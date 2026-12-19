import {
  TransferAdapter,
  type TransferAdapterProps,
  type TransferControls,
} from '@dreadnought/react/unstyled';
import styles from '#presentation/Fields/Transfer/Transfer.module.css';
import { Button } from '../../Controls/Button/index.ts';
import { Checkbox } from '../Checkbox/index.ts';
import { Input } from '../Input/index.ts';

export type TransferProps = TransferAdapterProps;

const styledControls: TransferControls = {
  Search: (props) => <Input {...props} controlSize="compact" />,
  Checkbox,
  Action: (props) => (
    <Button {...props} variant={props.disabled ? 'outlined' : 'primary'} size="compact" />
  ),
};

export function Transfer({ className, controls, ...props }: TransferProps) {
  return (
    <TransferAdapter
      {...props}
      controls={{ ...styledControls, ...controls }}
      className={[styles.root, className].filter(Boolean).join(' ')}
    />
  );
}
