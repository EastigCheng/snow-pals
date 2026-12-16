'use client'
import {noteId} from './note-id'
import {useState,useRef} from 'react'
import {Play,BookOpen,Plus,X} from 'lucide-react'
import ListPanel from './list-panel'
const groups=[['basic','入门核心技术'],['advanced','进阶技术'],['training','日常训练及拉伸放松']]
export type Note={category?:string,title:string,cover:string,url:string}
const post=(data:unknown)=>fetch('/api/notes',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
export default function Lessons({initial,editing,version}:{initial:Note[],editing:boolean,version:number}){
 const [list,set]=useState(initial),[rev,next]=useState(version),[index,select]=useState(-1),[draft,update]=useState<Note>({title:'',cover:'',url:''}),[busy,wait]=useState(false),[hint,say]=useState('')
 const ref=useRef<HTMLDialogElement>(null)
 function open(i:number){select(i);update(list[i]||{title:'',url:'',cover:''});say('');ref.current?.showModal()}
 async function save(remove=false){
 const match=draft.url.match(/https?:\/\/(?:www\.)?(?:xiaohongshu\.com|xhslink\.com|rednote\.com)\/[^\s，。！？【】<>「」]+/i)
 if(!match)return say('请粘贴小红书链接或分享文案')
 const url=match[0].replace(/^http:/,'https:').replace(/[),.]+$/,'')
 if(!remove&&list.some((n,i)=>noteId(n.url)===noteId(url)&&i!==index))return say('这条视频已添加')
 wait(true);say('正在保存…')
 try{
 let changed=list.filter((_,i)=>i!==index)
 if(!remove){
 let {title,cover}=draft
 if(!title||!cover){
 say('正在读取公开标题和封面…')
 const p=await post({url}).then(r=>r.json() as Promise<Partial<Note>>).catch(()=>({title:'',cover:''}))
 title=title||p.title||draft.url.split(/https?:\/\//)[0].trim().slice(0,100)
 cover=cover||p.cover||''
 }
 changed=[...list];changed[index<0?list.length:index]={url,title,cover,category:draft.category||'basic'}
 }
 const r=await post({notes:changed,version:rev})
 if(!r.ok)return say(r.status===409?'内容已变更，请刷新重试':r.status===413?'图片过多，请压缩后重试':'保存失败，请检查链接和登录状态')
 set(changed);next(rev+1);ref.current?.close()
 }catch{say('网络异常，请重试')}finally{wait(false)}
 }
 return <ListPanel title="单板入门必看内容" icon={<BookOpen/>} count={'共 '+list.length+' 条'}>
 {editing&&<button className="primary addLesson" onClick={()=>open(-1)}><Plus size={16}/>新增内容</button>}
 {groups.map(([id,label],order)=>{
 const entries=list.map((n,i)=>({n,i})).filter(({n})=>(n.category||'basic')===id)
 return <details className={'lessonGroup '+id} key={id} open>
 <summary><b>0{order+1}</b>{label}<small>{entries.length} 条</small></summary>
 <div className="lessons">{entries.map(({n,i})=><div key={n.url}>
 <a href={n.url} rel="noreferrer" className="lessonLink">
 <div className="cover">
 <span aria-hidden="true">{String(i+1).padStart(2,'0')}</span>
 {n.cover&&<img key={n.cover} loading="lazy" referrerPolicy="no-referrer" alt="" src={n.cover} onError={e=>e.currentTarget.hidden=true}/>}
 <i><Play size={11} fill="currentColor"/></i></div>
 <div className="lessonText"><strong>{n.title||'单板入门视频 '+String(i+1).padStart(2,'0')}</strong>
 <small>小红书{!n.title&&!n.cover?' · 查看原视频':''} ↗</small></div></a>
 {editing&&<button onClick={()=>open(i)}>编辑内容</button>}
 </div>)}</div></details>})}
 {editing&&<dialog ref={ref} onCancel={e=>busy&&e.preventDefault()}><button className="close" disabled={busy} onClick={()=>ref.current?.close()} aria-label="关闭"><X/></button>
 <h2>{index<0?'新增内容':'编辑内容'}</h2>
 <fieldset disabled={busy} style={{border:0,padding:0,margin:0,minWidth:0}}>
 <label>内容分类<select value={draft.category||'basic'} onChange={e=>update({...draft,category:e.target.value})}>{groups.map(([id,label])=><option value={id} key={id}>{label}</option>)}</select></label>
 <label>小红书链接或分享文案<textarea value={draft.url} onChange={e=>update({...draft,url:e.target.value,title:'',cover:''})}/></label>
 <label>标题（选填）<input value={draft.title} maxLength={150} placeholder="自动读取，未获取时可手动补充" onChange={e=>update({...draft,title:e.target.value})}/></label>
 <label>补充封面（选填）<input type="file" accept="image/*" onChange={async e=>{
 const f=e.target.files?.[0];if(!f)return
 wait(true)
 try{const img=await createImageBitmap(f),c=document.createElement('canvas'),s=Math.min(1,600/Math.max(img.width,img.height))
 c.width=img.width*s;c.height=img.height*s;c.getContext('2d')!.drawImage(img,0,0,c.width,c.height);img.close()
 update({...draft,cover:c.toDataURL('image/jpeg',.8)})}catch{say('未能读取图片，请重新选择')}finally{wait(false)}
 }}/></label>
 <p role="status">{hint||'若小红书要求验证，将先显示编号，之后可补充标题和封面。'}</p>
 <div className="inline">{index>=0&&<button onClick={()=>confirm('移除这条内容？')&&save(true)}>删除</button>}<button className="primary copy" onClick={()=>save()}>{index<0?'生成并保存':'保存内容'}</button></div>
 </fieldset></dialog>}
 </ListPanel>
}
