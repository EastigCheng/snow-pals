import {createRoot} from 'react-dom/client'
import Book from './book'
const root=createRoot(document.getElementById('app')!)
let active='',live=false
async function refresh(source:boolean){
 try{
 const r=await fetch(source?'https://snow-pals-kit-86.chirpytiger1024.chatgpt.site/api/feed':'./data.json',{cache:'no-store',credentials:'omit',signal:typeof AbortSignal.timeout==='function'?AbortSignal.timeout(8000):undefined})
 if(!r.ok)throw Error()
 const raw=await r.text(),data=JSON.parse(raw)
 if(!Array.isArray(data.start)||!Array.isArray(data.notes))throw Error()
 if(!source&&live)return
 if(source)live=true
 if(active===raw)return
 root.render(<Book key={data.revision+'-'+data.noteVersion+'-'+data.miniUrl} {...data} signed={false} owner={false}/>)
 active=raw
 }catch{if(!source&&!active)document.getElementById('app')!.textContent='清单加载失败，请刷新重试'}
}
function sync(){live=false;refresh(false);refresh(true)}
sync()
setInterval(()=>{if(!document.hidden)refresh(true)},60000)
