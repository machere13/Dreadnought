import {StrictMode,useState} from 'react';
import {afterEach,beforeEach,expect,it,vi} from 'vitest';
import {act,cleanup,fireEvent,render,screen,waitFor} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {ControlledSelect} from '../recipes/ControlledSelect';
import {TriggerDialog} from '../recipes/TriggerDialog';
import {EditForm} from '../recipes/EditForm';
import {Modal,Button} from './recipeUiBindings';

vi.mock('../../../packages/ui/src/adapters/react/components/DataDisplay/Icon/Icon.tsx',()=>({Icon:()=>null}));

beforeEach(()=>Object.defineProperties(HTMLDialogElement.prototype,{
  showModal:{configurable:true,value(){this.open=true;}},
  close:{configurable:true,value(){this.open=false;this.dispatchEvent(new Event('close'));}},
}));
afterEach(()=>{cleanup();vi.restoreAllMocks();delete (HTMLDialogElement.prototype as any).showModal;delete (HTMLDialogElement.prototype as any).close;});

it('removing a modal owner consumes the remaining click, but preserves fresh double actions',()=>{
  vi.useFakeTimers();
  try {
    function DestructiveRow(){
      const [exists,setExists]=useState(true),[copies,setCopies]=useState(0);
      return <><button onClick={()=>setCopies(n=>n+1)}>Duplicate survivor</button><output>{copies}</output>{exists&&
        <Modal title="Archive row" defaultOpen content="Confirm?" footer={<Button onClick={()=>setExists(false)}>Confirm archive</Button>}>
          {trigger=><Button {...trigger}>Archive</Button>}
        </Modal>}</>;
    }
    const view=render(<StrictMode><DestructiveRow/></StrictMode>);
    fireEvent.click(screen.getByRole('button',{name:'Confirm archive'}),{detail:1,clientX:80,clientY:120});
    const survivor=screen.getByRole('button',{name:'Duplicate survivor'});
    fireEvent.click(survivor,{detail:2,clientX:80,clientY:120});
    expect(view.container.querySelector('output')?.textContent).toBe('0');
    fireEvent.click(survivor,{detail:1,clientX:90,clientY:120});
    fireEvent.click(survivor,{detail:2,clientX:90,clientY:120});
    expect(view.container.querySelector('output')?.textContent).toBe('2');
    act(()=>vi.advanceTimersByTime(600));
  } finally {vi.useRealTimers();}
});

it('controlled Select keeps the parent value until accepted, including rejection',async()=>{
  const change=vi.fn();
  const view=render(<ControlledSelect value="anna" onValueChange={change}/>);
  const input=screen.getByRole('combobox',{name:'Исполнитель'});
  await userEvent.click(input);await userEvent.click(screen.getByRole('option',{name:'Мира'}));
  expect(change).toHaveBeenCalledWith('mira');
  expect((input as HTMLInputElement).value).toBe('Анна');
  view.rerender(<ControlledSelect value="mira" onValueChange={change}/>);
  expect((input as HTMLInputElement).value).toBe('Мира');
});

it('simultaneous Select instances have distinct labels and independent selection',async()=>{
  const left=vi.fn(),right=vi.fn();
  render(<><ControlledSelect value="anna" onValueChange={left}/><ControlledSelect value="mira" onValueChange={right}/></>);
  const inputs=screen.getAllByRole('combobox',{name:'Исполнитель'});
  expect(inputs[0].getAttribute('aria-labelledby')).not.toBe(inputs[1].getAttribute('aria-labelledby'));
  await userEvent.click(inputs[0]);await userEvent.keyboard('{End}{Enter}');
  expect(left).toHaveBeenCalledWith('mira');expect(right).not.toHaveBeenCalled();
  expect((inputs[1] as HTMLInputElement).value).toBe('Мира');
});

it('Modal requests open from its trigger and respects a delayed parent',async()=>{
  const change=vi.fn();const view=render(<TriggerDialog open={false} onOpenChange={change}/>);
  await userEvent.click(screen.getByRole('button',{name:'Редактировать'}));
  expect(change).toHaveBeenCalledWith(true);expect(screen.queryByRole('dialog')).toBeNull();
  view.rerender(<TriggerDialog open onOpenChange={change}/>);
  expect(screen.getByRole('dialog',{name:'Профиль'})).toBeTruthy();
  await userEvent.click(screen.getByRole('button',{name:'Отмена'}));
  expect(change).toHaveBeenLastCalledWith(false);
  expect(screen.getByRole('dialog',{name:'Профиль'})).toBeTruthy();
});

it('Cancel and Escape return focus to the retained trigger and discard the draft',async()=>{
  function Parent(){const[open,setOpen]=useState(false);return <TriggerDialog open={open} onOpenChange={setOpen}/>;}
  render(<StrictMode><Parent/></StrictMode>);
  const trigger=screen.getByRole('button',{name:'Редактировать'});
  await userEvent.click(trigger);await userEvent.type(screen.getByRole('textbox',{name:'Имя'}),'draft');
  await userEvent.click(screen.getByRole('button',{name:'Отмена'}));
  await waitFor(()=>expect(document.activeElement).toBe(trigger));
  await userEvent.click(trigger);expect((screen.getByRole('textbox',{name:'Имя'})as HTMLInputElement).value).toBe('');
  fireEvent.keyDown(screen.getByRole('dialog'),{key:'Escape'});
  await waitFor(()=>expect(document.activeElement).toBe(trigger));
});

it('form rejects whitespace visibly without calling save',async()=>{
  const save=vi.fn().mockResolvedValue(undefined);
  render(<EditForm initialName="   " save={save}/>);
  await userEvent.click(screen.getByRole('button',{name:'Сохранить'}));
  await screen.findByText('Введите имя');expect(save).not.toHaveBeenCalled();
  expect(screen.getByRole('textbox',{name:'Имя'}).getAttribute('aria-invalid')).toBe('true');
});

it('rapid submits start one promise, disable editing and expose a rejection',async()=>{
  let reject!:(error:Error)=>void;
  const save=vi.fn(()=>new Promise<void>((_,no)=>{reject=no;}));
  const {container}=render(<EditForm initialName="  Ada  " save={save}/>);
  fireEvent.submit(container.querySelector('form')!);fireEvent.submit(container.querySelector('form')!);
  await waitFor(()=>expect(save).toHaveBeenCalledTimes(1));expect(save).toHaveBeenCalledWith('Ada');
  expect((screen.getByRole('textbox',{name:'Имя'})as HTMLInputElement).disabled).toBe(true);
  await act(async()=>reject(Error('server rejected')));
  await screen.findByRole('alert');
  expect((screen.getByRole('button',{name:'Сохранить'})as HTMLButtonElement).disabled).toBe(false);
});

it('completion from an unmounted draft cannot update a new instance in StrictMode',async()=>{
  let resolve!:()=>void;const save=vi.fn(()=>new Promise<void>(yes=>{resolve=yes;}));
  const first=render(<StrictMode><EditForm initialName="old" save={save}/></StrictMode>);
  await userEvent.click(screen.getByRole('button',{name:'Сохранить'}));await waitFor(()=>expect(save).toHaveBeenCalledTimes(1));
  first.unmount();render(<StrictMode><EditForm initialName="new" save={vi.fn().mockResolvedValue(undefined)}/></StrictMode>);
  await act(async()=>resolve());
  expect((screen.getByRole('textbox',{name:'Имя'})as HTMLInputElement).value).toBe('new');
  expect((screen.getByRole('button',{name:'Сохранить'})as HTMLButtonElement).disabled).toBe(false);
  expect(screen.queryByRole('alert')).toBeNull();
});

it('reset restores the mounted draft without submitting',async()=>{
  const save=vi.fn();render(<EditForm initialName="Ada" save={save}/>);
  const input=screen.getByRole('textbox',{name:'Имя'});
  await userEvent.clear(input);await userEvent.type(input,'Lin');
  await userEvent.click(screen.getByRole('button',{name:'Сбросить'}));
  expect((input as HTMLInputElement).value).toBe('Ada');expect(save).not.toHaveBeenCalled();
});
