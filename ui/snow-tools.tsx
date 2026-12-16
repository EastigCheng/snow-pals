'use client'
import ListPanel from './list-panel'
import {useRef,useState,useEffect} from 'react'
import {Compass,X,Copy,Download,Check} from 'lucide-react'
import {copyProduct,inWechat} from './shop'
import {validMiniLink} from './mini'
const mini='#小程序://滑雪魔方/MKiyZnHb2hFlCRh'
const apps=[
 {title:'滑雪魔方',detail:'雪道地图及雪况·69家雪场实时进度',icon:'/ski-cube.png',url:''},
 {title:'滑呗',detail:'记录滑雪里程、组队看队友位置、买滑雪保险、看摄影师拍摄照片等',icon:'/huabei.jpg',url:'https://apps.apple.com/cn/app/%E6%BB%91%E5%91%97-%E6%88%91%E7%9A%84%E6%BB%91%E9%9B%AA%E5%9B%9E%E5%BF%86/id1040958847'},
 {title:'Windy',detail:'查询雪场实时风况',icon:'/windy.jpg',url:'https://apps.apple.com/cn/app/windy-com-%E5%A4%A9%E6%B0%94%E5%92%8C%E9%9B%B7%E8%BE%BE/id1161387262'}
]
export default function SnowTools({editing,miniUrl}:{editing:boolean,miniUrl:string}){
 const dialog=useRef<HTMLDialogElement>(null)
 const [status,setStatus]=useState('')
 const [launch,setLaunch]=useState(false)
 const [direct,setDirect]=useState(miniUrl)
 const [draft,setDraft]=useState(miniUrl)
 const [notice,setNotice]=useState('')
 useEffect(()=>setLaunch(!inWechat(navigator.userAgent)&&/iPhone|iPad|Android|Mobile/i.test(navigator.userAgent)),[])
 async function reveal(){
  if(!dialog.current?.open)dialog.current?.showModal()
  setStatus('正在复制…')
  setStatus(await copyProduct(mini)?'已复制小程序链接':'请长按下方链接复制')
 }
 async function save(){
  const url=draft.trim()
  if(!validMiniLink(url))return setNotice('请填写微信生成的 HTTPS URL Link')
  try{
   const res=await fetch('/api/mini',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({url})})
   if(!res.ok)throw Error()
   setDirect(url)
   setNotice('已保存')
  }catch{setNotice('保存失败，请刷新后重试')}
 }
 return <>
  <ListPanel title="滑雪常用小工具" icon={<Compass/>} count={'共 '+apps.length+' 个'}>
   <div className="toolStrip">
    {apps.map(({title,detail,icon,url})=>{
     const content=<>
      <img className="appIcon" alt="" width="40" height="40" src={icon}/>
      <strong>{title}</strong>
      <span className="toolAction">{url?<><Download/>App Store</>:direct?'打开小程序':<><Copy/>复制小程序链接</>}</span>
      <span className="toolSub">{detail}</span>
     </>
     return url||direct?<a key={title} className="toolItem" href={url||direct} rel="noopener noreferrer">{content}</a>:<button key={title} type="button" className="toolItem" onClick={reveal} aria-haspopup="dialog">{content}</button>
    })}
   </div>
   {editing&&<details><summary>设置滑雪魔方直达链接</summary>
    <input aria-label="小程序 URL Link" placeholder="https://wxaurl.cn/…" value={draft} onChange={e=>{setDraft(e.target.value);setNotice('')}}/>
    <button type="button" onClick={save}>保存链接</button> {notice}
   </details>}
  </ListPanel>
  <dialog ref={dialog} className="miniPanel" aria-label="滑雪魔方">
   <button className="close" aria-label="关闭" onClick={()=>dialog.current?.close()}><X/></button>
   <h2><img src={apps[0].icon} alt="" width="28" height="28"/>滑雪魔方</h2>
   <strong role="status">{status.startsWith('已复制')&&<Check size={18}/>}{status}</strong>
   <p>把链接粘贴到微信「文件传输助手」或好友聊天中，发送后点击蓝色链接即可打开滑雪魔方。</p>
   <textarea aria-label="小程序分享短链" readOnly rows={2} value={mini} onFocus={e=>e.currentTarget.select()} onClick={e=>e.currentTarget.select()}/>
   <div className="inline"><button onClick={reveal}><Copy/>重新复制</button>{launch?<a className="primary" href="weixin://">打开微信</a>:<button className="primary" onClick={()=>dialog.current?.close()}>知道了</button>}</div>
  </dialog>
 </>
}
