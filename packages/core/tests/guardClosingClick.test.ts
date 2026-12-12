import {afterEach,expect,it,vi} from 'vitest';
import {guardClosingClick} from '../src/actions/guardClosingClick';

const disposers:Array<()=>void>=[];
afterEach(()=>{disposers.splice(0).forEach(dispose=>dispose());document.body.innerHTML='';vi.useRealTimers();});
function gesture(){
  const button=document.createElement('button');document.body.append(button);
  const first=new MouseEvent('click',{bubbles:true,cancelable:true,detail:1,clientX:80,clientY:120});
  button.dispatchEvent(first);disposers.push(guardClosingClick(first));
  return button;
}
function click(button:Element,detail:number,x=80){
 const event=new MouseEvent('click',{bubbles:true,cancelable:true,detail,clientX:x,clientY:120});
 button.dispatchEvent(event);return event.defaultPrevented;
}
it('consumes only the continuation at the closing position',()=>{
 const button=gesture();expect(click(button,2)).toBe(true);
 expect(click(button,1)).toBe(false);expect(click(button,2)).toBe(false);
});
it('never blocks a keyboard activation or a new action at another position',()=>{
 const button=gesture();expect(click(button,0)).toBe(false);expect(click(button,2)).toBe(false);
 const other=gesture();expect(click(other,2,100)).toBe(false);
});
it('expires without a component owner and can be disposed explicitly',()=>{
 vi.useFakeTimers({toFake:['setTimeout','clearTimeout']});
 const button=gesture();vi.advanceTimersByTime(501);expect(click(button,2)).toBe(false);
 const next=gesture();disposers.at(-1)!();expect(click(next,2)).toBe(false);
});
it('does not interfere with another document',()=>{
 gesture();const iframe=document.createElement('iframe');document.body.append(iframe);
 const button=iframe.contentDocument!.createElement('button');iframe.contentDocument!.body.append(button);
 expect(click(button,2)).toBe(false);
});
it('consumes pointerup following a suppressed second mousedown, but releases a fresh click',()=>{
 const button=gesture();
 const down=new MouseEvent('mousedown',{bubbles:true,cancelable:true,detail:2,clientX:80,clientY:120});
 button.dispatchEvent(down);expect(down.defaultPrevented).toBe(true);
 const touch=new MouseEvent('pointerup',{bubbles:true,cancelable:true,clientX:80,clientY:120});
 Object.defineProperty(touch,'pointerType',{value:'touch'});
 button.dispatchEvent(touch);expect(touch.defaultPrevented).toBe(false);
 const up=new MouseEvent('pointerup',{bubbles:true,cancelable:true,clientX:80,clientY:120});
 button.dispatchEvent(up);expect(up.defaultPrevented).toBe(true);
 expect(click(button,1)).toBe(false);
 const fresh=new MouseEvent('pointerup',{bubbles:true,cancelable:true});
 button.dispatchEvent(fresh);expect(fresh.defaultPrevented).toBe(false);
});
