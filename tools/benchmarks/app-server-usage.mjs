export function parseAppServerUsage(events,{threadId,turnId}) {
 let last,terminal,snapshots=0;const seen=new Set(),ledger=[];
 const fields={input_tokens:'inputTokens',cached_input_tokens:'cachedInputTokens',output_tokens:'outputTokens',reasoning_output_tokens:'reasoningOutputTokens',total_tokens:'totalTokens'};
 for(const entry of events){
  if(entry.direction&&entry.direction!=='recv')continue;
  const e=entry.message??entry,p=e.params;
  if(e.method==='turn/completed'&&p.threadId===threadId&&p.turn.id===turnId)terminal=p.turn.status;
  if(e.method!=='thread/tokenUsage/updated')continue;
  if(p.threadId!==threadId||p.turnId!==turnId)throw Error('Unexpected thread/turn in isolated actor usage');
  const u=p.tokenUsage.total,next={};
  for(const [key,wire]of Object.entries(fields)){
   if(!Number.isSafeInteger(u[wire])||u[wire]<0)throw Error('Invalid usage '+wire);
   next[key]=u[wire];
  }
  if(next.total_tokens!==next.input_tokens+next.output_tokens||next.cached_input_tokens>next.input_tokens||next.reasoning_output_tokens>next.output_tokens)throw Error('Usage inconsistent');
  const identity=JSON.stringify(next);if(seen.has(identity))continue;
  if(last&&Object.keys(next).some(k=>next[k]<last[k]))throw Error('Usage counter regression');
  seen.add(identity);snapshots++;last=next;
  ledger.push({at:entry.at??null,...next});
 }
 return {...(last??Object.fromEntries(Object.keys(fields).map(k=>[k,null]))),fresh:last?last.input_tokens-last.cached_input_tokens+last.output_tokens:null,
  thread:threadId,turn:turnId,snapshots,ledger,terminal:terminal??null,reportedExact:!!last,
  accountingComplete:!!last&&terminal==='completed',
  note:terminal==='completed'?'Final cumulative server counters; not a monetary invoice':'Interrupted/missing final turn: exact observed counters only; unreported usage is unknown'};
}
