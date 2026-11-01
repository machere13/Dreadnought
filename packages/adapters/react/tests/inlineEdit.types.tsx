import { useInlineEdit } from '@dreadnought/react/logic';
import { useInlineEdit as fromRoot } from '@dreadnought/react';
import {
  useInlineEdit as fromUnstyled,
  InputAdapter,
  SelectAdapter,
} from '@dreadnought/react/unstyled';
import type { UseInlineEditOptions, UseInlineEditResult } from '@dreadnought/react/logic';

export function PublicInlineEditing(options: UseInlineEditOptions<string>) {
  const edit: UseInlineEditResult<string> = useInlineEdit(options);
  const select = fromUnstyled<string | null>({ value: null, onValueChange: () => {} });
  fromRoot({
    value: { id: 1 },
    onValueChange: (value) => value.id,
    isEqual: (left, right) => left.id === right.id,
  });
  const checked: () => Promise<boolean> = edit.confirm;
  void checked;
  return (
    <div {...edit.rootProps}>
      <button {...edit.previewProps}>Edit</button>
      <InputAdapter
        {...edit.editorProps}
        value={edit.draft}
        onChange={(event) => edit.setDraft(event.target.value)}
      />
      <SelectAdapter
        {...select.editorProps}
        value={select.draft}
        onValueChange={select.setDraft}
        options={[]}
      />
      <button {...edit.confirmProps}>Confirm</button>
      <button {...edit.cancelProps}>Cancel</button>
      {edit.error && <p {...edit.errorProps}>{edit.error}</p>}
    </div>
  );
}
