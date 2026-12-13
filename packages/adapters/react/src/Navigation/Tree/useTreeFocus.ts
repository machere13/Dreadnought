import { useLayoutEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import type { TreeKey } from '@dreadnought/core';

export function useTreeFocus<Key extends TreeKey>(
  rows: readonly { key: Key; parentKey: Key | null }[],
  root: RefObject<HTMLUListElement | null>,
) {
  const elements = useRef(new Map<Key, HTMLLIElement>());
  const [focusedKey, setFocusedKey] = useState<Key | undefined>();
  const previousParents = useRef(new Map<Key, Key | null>());
  const pendingFocus = useRef<{
    key: Key;
    element: HTMLLIElement;
    parents: Map<Key, Key | null>;
  } | null>(null);
  const visible = new Set(rows.map((row) => row.key));

  function fallback(key: Key | undefined, parents: Map<Key, Key | null>): Key | undefined {
    while (key !== undefined && !visible.has(key)) {
      const parent = parents.get(key);
      key = parent === null ? undefined : parent;
    }
    return key ?? rows[0]?.key;
  }
  const tabKey = fallback(focusedKey, previousParents.current);
  const parents = new Map(rows.map((row) => [row.key, row.parentKey]));

  function focus(key: Key) {
    elements.current.get(key)?.focus();
  }

  useLayoutEffect(() => {
    const pending = pendingFocus.current;
    pendingFocus.current = null;
    previousParents.current = parents;
    if (focusedKey !== tabKey) {
      setFocusedKey(tabKey);
    }
    if (!pending || pending.element.isConnected) {
      return;
    }
    const doc = pending.element.ownerDocument;
    const active = doc.activeElement;
    if (active && active !== doc.body && active !== pending.element && active !== root.current) {
      return;
    }
    const next = fallback(pending.key, pending.parents);
    if (next === undefined) {
      root.current?.focus();
    } else {
      focus(next);
    }
  });

  function itemRef(key: Key) {
    return (node: HTMLLIElement | null) => {
      if (!node) return;
      elements.current.set(key, node);
      return () => {
        if (node.ownerDocument.activeElement === node) {
          pendingFocus.current = { key: key, element: node, parents };
        }
        if (elements.current.get(key) === node) elements.current.delete(key);
      };
    };
  }
  return { tabKey, focus, elements, itemRef, setFocusedKey };
}
