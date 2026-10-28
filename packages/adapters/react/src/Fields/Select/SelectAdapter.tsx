import { Fragment } from 'react';
import { useSelect } from './useSelect.ts';
import { SelectOptionsAdapter } from './SelectOptionList.tsx';
import type { SelectAdapterProps } from './SelectAdapter.types.ts';
export function SelectAdapter(props: SelectAdapterProps) {
  const select = useSelect(props);
  const {
    multiple,
    allowClear,
    emptyContent = 'Нет вариантов',
    indicator = '▾',
    clearContent = '×',
    removeLabel = (option) => `Удалить ${option.label}`,
    removeContent = '×',
    tagRender,
    loading = false,
    loadingContent = 'Загрузка…',
    optionRender,
    required,
    disabled,
    slotProps = {},
  } = props;
  const { visibleTags, hiddenTagCount, nativeOptions } = select;
  const nativeOption = (option: (typeof select.state.options)[number]) => (
    <option key={option.value} value={option.value} disabled={option.disabled}>
      {option.label}
    </option>
  );
  const control = <input {...select.controlProps} />;
  return (
    <div {...select.rootProps}>
      {multiple ? (
        <div {...slotProps.selection} data-slot="selection">
          {visibleTags.map((option) => {
            const tagDisabled = Boolean(
              disabled || option.disabled || (required && select.state.values.length === 1),
            );
            if (tagRender) {
              return (
                <Fragment key={option.value}>
                  {tagRender(option, {
                    disabled: tagDisabled,
                    removeLabel: removeLabel(option),
                    onRemove: () => {
                      if (!tagDisabled) select.remove(option.value);
                    },
                  })}
                </Fragment>
              );
            }
            return (
              <span {...slotProps.tag} key={option.value} data-slot="tag">
                <span {...slotProps.tagLabel} data-slot="tag-label">
                  {option.label}
                </span>
                <button
                  {...slotProps.remove}
                  type="button"
                  data-slot="remove"
                  aria-label={removeLabel(option)}
                  disabled={tagDisabled}
                  onClick={(event) => {
                    slotProps.remove?.onClick?.(event);
                    if (!event.defaultPrevented) select.remove(option.value);
                  }}
                >
                  {removeContent}
                </button>
              </span>
            );
          })}
          {hiddenTagCount > 0 && (
            <span {...slotProps.tag} data-slot="tag" data-summary="">
              +{hiddenTagCount}
            </span>
          )}
          {control}
        </div>
      ) : (
        control
      )}
      {allowClear && select.state.values.length > 0 && (
        <button {...select.clearProps}>{clearContent}</button>
      )}
      <span data-slot="indicator" aria-hidden="true">
        {indicator}
      </span>
      <select {...select.nativeProps}>
        {!multiple && <option value="" />}
        {select.virtual.enabled
          ? nativeOptions.selected.map(nativeOption)
          : select.state.groups.map((group, index) =>
              group.label === undefined ? (
                group.options.map(nativeOption)
              ) : (
                <optgroup key={index} label={group.label} disabled={group.disabled}>
                  {group.options.map(nativeOption)}
                </optgroup>
              ),
            )}
        {nativeOptions.additional.map(nativeOption)}
      </select>
      <div {...select.popupProps}>
        {loading && (
          <div data-slot="loading" role="status">
            {loadingContent}
          </div>
        )}
        <SelectOptionsAdapter select={select} slotProps={slotProps} optionRender={optionRender} />
        {!loading && select.state.filteredOptions.length === 0 && (
          <div data-slot="empty" role="status">
            {emptyContent}
          </div>
        )}
      </div>
    </div>
  );
}
