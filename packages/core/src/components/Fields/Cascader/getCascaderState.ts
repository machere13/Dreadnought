export interface CascaderOption {
  value: string;
  label: string;
  disabled?: boolean;
  children?: readonly CascaderOption[];
}

export interface CascaderState {
  columns: readonly (readonly CascaderOption[])[];
  path: readonly CascaderOption[];
  complete: boolean;
}

export function getCascaderState(
  options: readonly CascaderOption[],
  value: readonly string[] = [],
): CascaderState {
  const columns = [options];
  const path: CascaderOption[] = [];
  for (let depth = 0; depth < columns.length; depth++) {
    const column = columns[depth];
    if (new Set(column.map((item) => item.value)).size !== column.length) {
      throw new RangeError('Cascader values must be unique within a column');
    }
    if (depth >= value.length) break;
    const item = column.find((item) => item.value === value[depth]);
    if (!item || item.disabled) break;
    path.push(item);
    if (item.children?.length) columns.push(item.children);
  }
  return {
    columns,
    path,
    complete: path.length === value.length && path.length > 0 && !path.at(-1)?.children?.length,
  };
}
