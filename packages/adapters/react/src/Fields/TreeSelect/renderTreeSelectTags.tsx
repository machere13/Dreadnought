import type { TreeKey } from '@dreadnought/core';
import type { TreeSelectAdapterProps, UseTreeSelectResult } from './treeSelect.types.ts';

type TagOptions<RecordType, Key extends TreeKey> = Pick<
  TreeSelectAdapterProps<RecordType, Key>,
  'tagRender' | 'getDisabled' | 'getCheckDisabled'
> &
  Required<Pick<TreeSelectAdapterProps<RecordType, Key>, 'renderAction' | 'slotClassNames'>> & {
    remove: (key: Key) => void;
  };

export function renderTreeSelectTags<RecordType, Key extends TreeKey>(
  model: UseTreeSelectResult<RecordType, Key>,
  {
    tagRender,
    getDisabled,
    getCheckDisabled,
    renderAction,
    slotClassNames,
    remove,
  }: TagOptions<RecordType, Key>,
) {
  return model.tags.map((tag) => (
    <span key={`${typeof tag.key}:${tag.key}`} data-slot="tag" className={slotClassNames.tag}>
      {tagRender ? (
        tagRender(tag, {
          disabled:
            model.disabled ||
            model.readOnly ||
            Boolean(tag.record && (getDisabled?.(tag.record) || getCheckDisabled?.(tag.record))),
          onRemove: () => remove(tag.key),
          removeLabel: `Удалить ${tag.label}`,
        })
      ) : (
        <>
          <span className={slotClassNames.tagLabel}>{tag.label}</span>
          {!model.readOnly &&
            renderAction({
              action: 'remove',
              type: 'button',
              'aria-label': `Удалить ${tag.label}`,
              disabled:
                model.disabled ||
                Boolean(
                  tag.record && (getDisabled?.(tag.record) || getCheckDisabled?.(tag.record)),
                ),
              onClick: () => remove(tag.key),
              children: '×',
            })}
        </>
      )}
    </span>
  ));
}
