const ui=document.getElementById('ui');
const out=document.getElementById('out');
ui.innerHTML='<div class="col"><small>JSON A</small><textarea id="a">{"name":"app","version":1,"debug":false}</textarea></div><div class="col"><small>JSON B</small><textarea id="b">{"name":"app","version":2,"debug":true,"mode":"dev"}</textarea></div><button id="go">Diff</button>';
function run(){
  try{
    const a=JSON.parse(document.getElementById('a').value);
    const b=JSON.parse(document.getElementById('b').value);
    const keys=[...new Set([...Object.keys(a),...Object.keys(b)])];
    const changed=keys.filter(k=>JSON.stringify(a[k])!==JSON.stringify(b[k]));
    out.textContent=changed.length?changed.map(k=>`${k}: ${JSON.stringify(a[k])} -> ${JSON.stringify(b[k])}`).join('\n'):'No key changes';
  }catch(e){out.textContent='Invalid JSON: '+e.message}
}
ui.addEventListener('click',e=>{if(e.target.id==='go')run()});run();
