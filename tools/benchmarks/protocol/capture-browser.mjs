export async function serveCaptures({tab,viewport,fs,queue,allowedOutputRoot,deadline}) {
  const seen=new Set();
  while(Date.now()<deadline) {
    const files=(await fs.readdir(queue)).filter(file=>file.endsWith('.request.json')&&!seen.has(file));
    for(const file of files) {
      seen.add(file);
      const request=JSON.parse(await fs.readFile(queue+'/'+file,'utf8'));
      if(!request.url.startsWith('http://127.0.0.1:5791/?capture=')||
        !request.output.replaceAll('\\','/').startsWith(allowedOutputRoot.replaceAll('\\','/')+'/'))
        throw Error('Capture request outside frozen local scope');
      try {
        const saved=JSON.parse(await fs.readFile(request.output+'/browser.json','utf8'));
        if(saved.id===request.id)continue;
        throw Error('Capture output belongs to another request');
      } catch(error){if(error.code!=='ENOENT')throw error;}
      const result={id:request.id,startedAt:new Date().toISOString(),passed:false,views:[]};
      try {
        for(const [name,width,height] of [['wide',1920,1080],['narrow',390,844]]) {
          if(Date.now()>=request.deadline)throw Error('Capture deadline reached');
          await viewport.set({width,height});
          if(name==='wide')await tab.goto(request.url);else await tab.reload();
          const snapshot=await tab.playwright.domSnapshot();
          if(!snapshot.includes('Увеличить')||!snapshot.includes('Сбросить'))throw Error('Counter controls missing');
          const count=()=>tab.playwright.locator('output').innerText();
          if((await count()).trim()!=='0')throw Error('Initial count must be zero');
          await tab.playwright.getByRole('heading',{name:'Счётчик',exact:true}).click();
          await tab.playwright.domSnapshot();
          await tab.pressKey(null,'Tab');
          await tab.getAXState({emit:false});
          const active=await tab.playwright.evaluate(()=>document.activeElement?.textContent?.trim());
          if(active!=='Увеличить')throw Error('Tab must enter increment; observed focus: '+active);
          await tab.pressKey(null,'Return');
          await tab.getAXState({emit:false});
          if((await count()).trim()!=='1')throw Error('Keyboard increment failed');
          await tab.pressKey(null,'Tab');
          await tab.getAXState({emit:false});
          await tab.pressKey(null,'space');
          await tab.getAXState({emit:false});
          if((await count()).trim()!=='0')throw Error('Keyboard reset failed');
          const geometry=await tab.playwright.evaluate(()=>({
            width:innerWidth,height:innerHeight,overflow:document.documentElement.scrollWidth>innerWidth,
            controls:[...document.querySelectorAll('button')].map(el=>{
              const r=el.getBoundingClientRect(),s=getComputedStyle(el);
              return {name:el.textContent.trim(),left:r.left,right:r.right,top:r.top,bottom:r.bottom,display:s.display};
            }),focus:document.activeElement?.textContent?.trim(),
            focusStyle:document.activeElement?{outline:getComputedStyle(document.activeElement).outline,shadow:getComputedStyle(document.activeElement).boxShadow}:null
          }));
          if(geometry.width!==width||geometry.height!==height||geometry.overflow||geometry.focus!=='Сбросить'||
            geometry.controls.some(r=>r.left<0||r.right>width||r.top<0||r.bottom>height||r.display==='none'))
            throw Error('Viewport geometry or surviving keyboard focus failed');
          await fs.writeFile(request.output+'/'+name+'.png',await tab.screenshot({fullPage:false}));
          await tab.playwright.getByRole('button',{name:'Увеличить',exact:true}).click();
          await tab.playwright.domSnapshot();
          if((await count()).trim()!=='1')throw Error('Pointer increment failed');
          await tab.playwright.getByRole('button',{name:'Сбросить',exact:true}).click();
          await tab.playwright.domSnapshot();
          if((await count()).trim()!=='0')throw Error('Pointer reset failed');
          result.views.push({name,geometry,pointer:true,keyboard:true});
        }
        const logs=await tab.dev.logs({levels:['error'],limit:100});
        result.errors=logs.filter(row=>Date.parse(row.timestamp)>=Date.parse(result.startedAt));
        if(result.errors.length)throw Error('Browser console errors');
        result.passed=true;
      } catch(error){result.error=String(error);}
      result.finishedAt=new Date().toISOString();
      await fs.writeFile(request.output+'/browser.next.json',JSON.stringify(result,null,2));
      await fs.rename(request.output+'/browser.next.json',request.output+'/browser.json');
    }
    await new Promise(resolve=>setTimeout(resolve,100));
  }
}
