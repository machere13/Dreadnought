import { useEffect, useRef, useState } from 'react';
import type { TableRowKey } from '../Table/index.ts';

export interface CrudField<T> {
  key: Extract<keyof T, string>;
  label: string;
  type?: 'text' | 'email' | 'url' | 'tel';
  required?: boolean;
  filter?: boolean;
  defaultSortOrder?: 'ascend' | 'descend';
}
export type CrudDraft<T> = Partial<Record<Extract<keyof T, string>, string>>;
type Operation<T> = { kind: 'create'; record?: undefined } | { kind: 'edit' | 'delete'; record: T };
export interface UseCrudViewOptions<T extends object> {
  fields: readonly CrudField<T>[];
  rowKey: (record: T) => TableRowKey;
  defaultRows?: readonly T[];
  load?: (signal: AbortSignal) => Promise<readonly T[]>;
  onSave: (draft: CrudDraft<T>, record: T | undefined, signal: AbortSignal) => T | Promise<T>;
  onDelete?: (record: T, signal: AbortSignal) => void | Promise<void>;
}
function message(error: unknown) {
  return error instanceof Error && error.message ? error.message : 'Не удалось выполнить операцию';
}
function validateRows<T>(rows: readonly T[], key: (row: T) => TableRowKey) {
  const keys = rows.map(key);
  if (
    keys.some((k) => typeof k !== 'string' && !Number.isFinite(k)) ||
    new Set(keys.map(String)).size !== rows.length
  )
    throw Error('Для каждой записи нужен уникальный ключ');
}
export function useCrudView<T extends object>({
  fields,
  rowKey,
  defaultRows = [],
  load,
  onSave,
  onDelete,
}: UseCrudViewOptions<T>) {
  const [rows, setRows] = useState<readonly T[]>(() => {
    validateRows(defaultRows, rowKey);
    return defaultRows;
  });
  const [loading, setLoading] = useState(!!load);
  const [loadError, setLoadError] = useState('');
  const [operation, setOperation] = useState<Operation<T> | null>(null);
  const [draft, setDraft] = useState<CrudDraft<T>>({});
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const active = useRef<Operation<T> | null>(null);
  const pending = useRef<AbortController | null>(null);
  const loader = useRef(load);
  const key = useRef(rowKey);
  useEffect(() => {
    loader.current = load;
    key.current = rowKey;
  }, [load, rowKey]);
  function request() {
    if (!loader.current || active.current) return;
    pending.current?.abort();
    const controller = new AbortController();
    pending.current = controller;
    setLoading(true);
    setLoadError('');
    const fetchRows = loader.current;
    Promise.resolve()
      .then(() => (controller.signal.aborted ? [] : fetchRows(controller.signal)))
      .then((next) => {
        if (controller.signal.aborted) return;
        validateRows(next, key.current);
        setRows(next);
      })
      .catch((reason) => {
        if (!controller.signal.aborted) setLoadError(message(reason));
      })
      .finally(() => {
        if (controller.signal.aborted) return;
        pending.current = null;
        setLoading(false);
      });
  }
  useEffect(() => {
    request();
    return () => pending.current?.abort();
  }, []);
  function begin(next: Operation<T>) {
    if (pending.current || active.current || loading || loadError) return;
    const values: CrudDraft<T> = {};
    for (const field of fields) values[field.key] = String(next.record?.[field.key] ?? '');
    setDraft(values);
    setError('');
    active.current = next;
    setOperation(next);
  }
  function cancel() {
    if (!operation || active.current !== operation) return;
    active.current = null;
    pending.current?.abort();
    pending.current = null;
    setOperation(null);
    setDraft({});
    setError('');
    setSaving(false);
  }
  async function confirm() {
    if (!operation || active.current !== operation || pending.current) return;
    const { record } = operation;
    for (const field of fields) {
      if (operation.kind !== 'delete' && field.required && !draft[field.key]?.trim()) {
        setError('Заполните поле «' + field.label + '»');
        return;
      }
    }
    const controller = new AbortController();
    pending.current = controller;
    setSaving(true);
    setError('');
    try {
      let next: readonly T[];
      if (operation.kind === 'delete') {
        await onDelete?.(operation.record, controller.signal);
        next = rows.filter((row) => rowKey(row) !== rowKey(operation.record));
      } else {
        const saved = await onSave({ ...draft }, record, controller.signal);
        if (controller.signal.aborted) return;
        next = record
          ? rows.map((row) => (rowKey(row) === rowKey(record) ? saved : row))
          : [...rows, saved];
      }
      if (controller.signal.aborted) return;
      validateRows(next, rowKey);
      setRows(next);
      active.current = null;
      setOperation(null);
      setDraft({});
    } catch (reason) {
      if (!controller.signal.aborted) setError(message(reason));
    } finally {
      if (!controller.signal.aborted) {
        pending.current = null;
        setSaving(false);
      }
    }
  }
  return {
    rows,
    loading,
    loadError,
    operation,
    draft,
    error,
    saving,
    confirm,
    cancel,
    reload: request,
    create: () => begin({ kind: 'create' }),
    edit: (record: T) => begin({ kind: 'edit', record }),
    remove: (record: T) => begin({ kind: 'delete', record }),
    change: (field: CrudField<T>['key'], value: string) => {
      if (operation && active.current === operation && !pending.current) {
        setDraft((prev) => ({ ...prev, [field]: value }));
        setError('');
      }
    },
  };
}
