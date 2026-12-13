import {useEffect,useRef,useState} from 'react';
const teams={dev:['library','website'],design:['docs']};
const initial={team:'',project:'',code:'',comment:''};
export default function App(){
 const [v,set]=useState(initial), [error,fail]=useState(''), [result,show]=useState(null), [busy,wait]=useState(false);
 const timer=useRef();
 useEffect(()=>()=>clearTimeout(timer.current),[]);
 function change(next){
   clearTimeout(timer.current); wait(false);fail('');show(null);set(next);
 }
 function field(key){
   return {'data-testid':key, value:v[key],onChange:e=>change({...v,[key]:e.target.value,...(key==='team'?{project:''}:{})})};
 }
 function submit(e){
   e.preventDefault();
   if(!v.code.trim())return fail('Введите код');
   wait(true);fail('');show(null);
   timer.current=setTimeout(()=>{
     wait(false);
     if(v.code==='admin')fail('Код занят');
     else if(v.code==='offline')fail('Ошибка отправки');
     else show(v);
   },150);
 }
 return <main><style>{`
 body{background:#f2f5fa;color:#192941;font:16px/1.5 system-ui;margin:0}
 main{max-width:640px;margin:auto;padding:20px}
 form{background:white;border-radius:20px;padding:24px;display:grid;gap:18px}
 label{display:grid;gap:6px}input,select,textarea,button{font:inherit;padding:9px;border:1px solid #79889e;border-radius:8px;min-width:0}
 :focus-visible{outline:3px solid #3377ff;outline-offset:2px}
 output{display:block;overflow-wrap:anywhere;margin-top:12px}
 `}</style><h1>Заявка на проект</h1>
 <form onSubmit={submit}>
 <FieldLabel>Команда<select required {...field('team')}><option value="">Выберите</option>{Object.keys(teams).map(t=><option key={t}>{t}</option>)}</select></FieldLabel>
 <FieldLabel>Проект<select required disabled={!v.team} {...field('project')}><option value="">Выберите</option>{teams[v.team]?.map(p=><option key={p}>{p}</option>)}</select></FieldLabel>
 <FieldLabel>Код<input required {...field('code')}/></FieldLabel>
 <FieldLabel>Комментарий<textarea {...field('comment')}/></FieldLabel>
 {error&&<div role="alert" data-testid="error">{error}</div>}
 <SubmitButton buttonType="submit" disabled={busy} data-testid="submit">Отправить</SubmitButton>
 <button type="button" data-testid="reset" onClick={()=>change(initial)}>Сбросить</button>
 </form>{result&&<output data-testid="result">{JSON.stringify(result)}</output>}</main>
}
