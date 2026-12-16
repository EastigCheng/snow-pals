'use client'
import Lessons,{type Note} from './lessons'
import ListPanel from './list-panel'
import SnowTools from './snow-tools'
import {useRef,useState,useEffect} from 'react'
import {Share2,Link2,LockKeyhole,Plus,X,Pencil,Trash2,Wallet,MountainSnow,Snowflake,ClipboardList,ShoppingBag,ChevronDown,Check} from 'lucide-react'
import {destination,copyProduct,inWechat} from './shop'
import {Item} from './gear'
import {totals,bounds} from './totals'
const kinds=['必买','按需购买','可租借或替代','可选升级']
const money=(n:number)=>'¥ '+n.toLocaleString('zh-CN',{minimumFractionDigits:Number.isInteger(n)?0:2,maximumFractionDigits:2})
function ProductLink({i}:{i:Item}){
 const shop=destination(i.url,i.taobaoId),panel=useRef<HTMLDialogElement>(null)
 const [status,setStatus]=useState(''),[manual,setManual]=useState(false)
 const [wechat,setWechat]=useState(false),[attempt,setAttempt]=useState(false)
 const key=String(i.id)
 const code=shop?.message.match(/￥[^￥]+￥/)?.[0]
 const text=code||shop?.message||i.url
 const label=code?'1688 口令':shop?.name+'分享内容'
 const copied=useRef(false)
 useEffect(()=>{
  setWechat(inWechat(navigator.userAgent))
  if(shop&&(new URL(location.href).searchParams.get('shop')===key||location.hash==='#shop-'+key)&&panel.current&&!panel.current.open){
    setStatus('点手机端按钮将复制'+label+'并尝试打开 App。')
    panel.current.showModal()
  }
 },[key,i.url])
 if(!shop)return <a href={i.url} target="_self" rel="noopener noreferrer" aria-label={i.name+' · 商品链接'}><Link2/>{i.url.includes('yangkeduo.com')?'拼多多链接':'查看商品'}</a>
 const {name,web,deep}=shop
 function copy(){
  setStatus('正在复制…')
  copyProduct(text).then(ok=>{
    copied.current=ok
    setManual(!ok)
    setStatus(ok?'已复制'+label:'请长按下方文字手动复制')
  })
 }
 function show(){
  setAttempt(false)
  copied.current=false
  if(!panel.current?.open)panel.current?.showModal()
  copy()
  const u=new URL(location.href)
  u.hash=''
  u.searchParams.set('shop',key)
  history.replaceState(history.state,'',u.href)
 }
 function clean(){
  const u=new URL(location.href)
  if(u.searchParams.get('shop')===key)u.searchParams.delete('shop')
  if(u.hash==='#shop-'+key)u.hash=''
  history.replaceState(history.state,'',u.href)
 }
 return <>
 <a href={i.url} target="_self" rel="noopener noreferrer" aria-label={i.name+' · '+name+'链接'} onClick={e=>{
  if(e.ctrlKey||e.altKey||e.shiftKey||e.metaKey)return
  e.preventDefault()
  show()
 }}><Link2/>{name}链接</a>
 <dialog className="shopPanel" aria-label={i.name} ref={panel} onClose={clean}>
 <button className="close" aria-label="关闭" onClick={()=>panel.current?.close()}><X/></button>
 <h2>{i.name}</h2>
 <p role="status">{status}</p>
 {manual&&<textarea aria-label="待复制内容" readOnly rows={code?1:3} value={text} onFocus={e=>e.currentTarget.select()} onClick={e=>e.currentTarget.select()}/>}
 <a href={deep} target="_self" onClick={()=>{if(!copied.current)copy();setAttempt(true)}} className="primary copy launch">手机端打开{name}</a>
 <a className="desktopLink" href={web} target="_self" rel="noreferrer">电脑端打开链接</a>
 {wechat&&<p className="shopHelp">{attempt?'没有跳转？请点':'如微信拦截，请点'}右上角「···」，选择「在浏览器打开」，再点「手机端打开{name}」。</p>}
 {code&&<p className="shopHelp">若 1688 没有自动识别口令，可粘贴到首页搜索框。</p>}
 </dialog>
 </>
}
function Photo({i}:{i:Item}){
 const [bad,set]=useState('')
 return <div className="pic">{i.image&&bad!==i.image?<img src={i.image.endsWith("/ashwagandha.webp")?"./images/ashwagandha.webp":i.image} referrerPolicy="no-referrer" alt={i.name} onError={()=>set(i.image)}/>:i.url.includes("ShoJowIFYq")?<img src="/base-layer.webp" style={{objectFit:"cover",objectPosition:"center"}} alt="灰色速干衣上衣和长裤"/>:i.url.includes("kIrN1g20")?<img src="/socks.webp" alt="中兴球黑绿滑雪袜"/>:i.url.includes("jFZfXjfAOIZKVfr")?<img src="/ng22.webp" alt="南恩全天候感光变色雪镜"/>:i.url.includes("oWse2ArySm")?<img src="/liner.webp" alt="触屏手套内胆"/>:i.url.includes("DPkF0K6dju")?<img src="/hat.webp" alt="字母针织帽"/>:i.url.includes("VRUfDGjYJg")?<img src="/gloves.webp" alt="护腕滑雪手套"/>:i.url.includes("jEIWGgp1YzAHGUp")?<img src="/ejeas-s2.webp" alt="爱骑仕 S2 雪鹰马年限定款（半盔）"/>:i.id>=20&&i.id<=23?<img src={"/extra-"+(i.id-20)+".webp"} alt={i.name+"示意图"}/>:i.id<16?<div title="装备示意图" style={{backgroundPosition:(i.id%4*100/3)+'% '+(Math.floor(i.id/4)*100/3)+'%'}}/>:<ShoppingBag/>}</div>
}
export default function Book({owner,signed,start,revision,miniUrl,notes,noteVersion}:{notes:Note[],noteVersion:number,miniUrl:string,owner:boolean,signed:boolean,start:Item[],revision:number}){
 const [items,list]=useState(start),[version,rev]=useState(revision),[tab,filter]=useState(-1),[edit,mode]=useState(false),[draft,d]=useState<Item|null>(null),[busy,b]=useState(false),[hint,h]=useState(''),[share,show]=useState(false),[toast,t]=useState(''),[origin,o]=useState('')
 const dialog=useRef<HTMLDialogElement>(null),timer=useRef<any>(null)
 function notify(s:string){clearTimeout(timer.current);t(s);timer.current=setTimeout(()=>t(''),2900)}
 const shown=items.filter(i=>tab===-1||i.p===tab).sort((a,b)=>a.p-b.p)
 const {priority,subtotal,subtotalMax,total,totalMax}=totals(items,tab)
 const displayPrice=(v:number|string|null)=>{const b=bounds(v);return b?(b[0]===b[1]?money(b[0]):money(b[0])+' – '+money(b[1])):'待确认'}
 function open(i?:Item){show(false);h('');d(i||{name:'',id:Date.now(),url:'',note:'',p:tab<0?0:tab,price:null,image:''});dialog.current?.showModal()}
 async function save(next:Item[]){
 b(true);h('')
 try{
 const res=await fetch('/api/list',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({items:next,version})})
 if(!res.ok)throw Error(res.status===409?'清单已在其他页面更新，请刷新后重试。':res.status===403?'请用站主账号重新登录。':'保存失败，请检查网址和价格。')
 list(next);rev(version+1);dialog.current?.close();notify('已保存，朋友刷新页面即可看到')
 }catch(e){const msg=(e as Error).message;dialog.current?.open?h(msg):notify(msg)}finally{b(false)}
 }
 async function read(i:Item){
 if(!/^https?:\/\//i.test(i.url)){h('请先粘贴商品网址');return}
 b(true);h('正在读取商品页面…')
 try{
 const r=await fetch('/api/read',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({url:i.url})})
 const a=await r.json() as {image:string,price:number|null,foreign:boolean}
 d({...i,...(a.price!==null?{estimate:'',ref:''}:{}),image:a.image||i.image,price:a.price??i.price})
 h([a.image?'已读取图片':'未获取图片，可手填图片网址',a.foreign?'外币商品请换算成人民币':a.price?'已读取参考价，请核对规格':'未获取价格，请手填人民币价格'].join('。'))
 }catch{h('读取失败，可手动填写图片网址和价格。')}finally{b(false)}
 }
 const exists=items.some(i=>i.id===draft?.id)
 return <>
 <header><nav><div className="brand"><MountainSnow size={34} strokeWidth={2.3}/>东东的滑雪搭子</div><div className="actions">{owner&&<button disabled={busy} onClick={()=>{mode(!edit);filter(-1)}}>{edit?<Check/>:<Pencil/>}{edit?'完成':'编辑清单'}</button>}<button className="primary" onClick={()=>{d(null);show(true);o(location.origin+location.pathname.replace(/\/$/,"")+'/?share=snowpals');dialog.current?.showModal()}}><Share2/>分享清单</button></div></nav></header>
 <main><section className="hero">
 <div className="flakes" aria-hidden>{Array.from({length:38},(_,i)=><i key={i} style={{left:(i*37%101)+'%',animationDuration:6+i%7+'s',animationDelay:-(i*17%13)+'s',width:3+i%5,height:3+i%5}}/>)}</div>
 <div className="intro"><div className="eyebrow"><Snowflake size={18}/> SNOWBOARD GUIDE</div>
 <h1>滑雪装备清单</h1><p>第一次滑单板，哪些值得买，哪些可以租？</p></div></section>
 <SnowTools editing={edit&&owner} miniUrl={miniUrl}/>
 <ListPanel title="装备清单" icon={<ClipboardList/>} count={'共 '+items.length+' 件'}
  summary={<div className="cost" aria-live="polite" aria-atomic="true">
   <div><Wallet/>P{priority} 装备总价 <strong>{shown.some(i=>i.p===priority&&i.price!==null)?displayPrice(subtotal===subtotalMax?subtotal:subtotal+"-"+subtotalMax):'待确认'}</strong></div>
   <small>全部装备总价 {displayPrice(total===totalMax?total:total+"-"+totalMax)}</small>
  </div>}
  controls={<div className="tabs">{[-1,...kinds.map((_,index)=>index)].map(p=><button key={p} className={tab===p?'active':''} aria-pressed={tab===p} onClick={()=>filter(p)}>{p<0?'全部':<><b className={'p'+p}>P{p}</b>{kinds[p]}</>}<span>{items.filter(i=>p===-1||i.p===p).length}</span></button>)}{edit&&<button className="add" onClick={()=>open()}><Plus/>添加装备</button>}</div>}
  columns={['装备名称','优先级','参考价格','备注 · 为什么买',edit?'管理':'商品链接']}>
 {shown.map(i=><article className="row" key={i.id}>
 <div className="name"><Photo i={i}/>{i.name}</div>
 <div className="priority">{edit?<label className="sel"><select aria-label={i.name+'优先级'} value={i.p} disabled={busy} onChange={e=>save(items.map(v=>v.id===i.id?{...i,p:+e.target.value}:v))}>{kinds.map((s,j)=><option key={s} value={j}>P{j} {s}</option>)}</select><ChevronDown size={14}/></label>:<b className={'p'+i.p} title={kinds[i.p]}>P{i.p}</b>}</div>
 <div className="price">{i.price===null?<span>待确认</span>:<>{displayPrice(i.price)}{i.estimate==="平台加补后起价"?" 起":""}</>}</div>
 <div className="note">{i.note||'—'}</div>
 <div className="link">{edit?<button disabled={busy} onClick={()=>open(i)}><Pencil/>编辑</button>:i.url?<ProductLink i={i}/>:<span><Link2/>待添加</span>}</div>
 </article>)}
 {!shown.length&&<p className="empty">这里还没有装备</p>}
 </ListPanel>
 <Lessons initial={notes} editing={edit&&owner} version={noteVersion}/>
 <footer><span>图片含装备示意图和同系列参考图。总价只计已填价的商品，实际价格以所选规格为准。</span>{!owner&&(signed?<span><LockKeyhole/>只读模式</span>:<a href="/signin-with-chatgpt?return_to=%2F" target="_top"><LockKeyhole/>站主登录</a>)}</footer>
 </main>
 <dialog ref={dialog} onCancel={e=>{if(busy)e.preventDefault()}}>
 <button className="close" disabled={busy} aria-label="关闭" onClick={()=>dialog.current?.close()}><X/></button>
 {share?<><h2>分享清单</h2><div className="sharePreview"><img width="56" height="56" src="/snow-pals.jpg" alt=""/><div><strong>滑雪装备清单</strong><br/><span>东东的雪搭子</span></div></div><p>获得链接的朋友都可以查看，只有站主能编辑。</p><input readOnly value={origin} onClick={e=>e.currentTarget.select()}/><button className="primary copy" onClick={async()=>{try{await navigator.clipboard.writeText(origin);dialog.current?.close();notify('已复制清单链接')}catch{dialog.current?.querySelector('input')?.select();window.prompt('请复制链接',origin)}}}><Link2/>复制链接</button></>:draft&&owner&&<form onSubmit={e=>{e.preventDefault();if(draft.price!==null&&!bounds(draft.price)){h('请输入有效价格，例如 100 或 100-200');return}if(draft.name.trim())save(exists?items.map(i=>i.id===draft.id?draft:i):[...items,draft])}}>
 <h2>{exists?'编辑':'添加'}装备</h2>
 <fieldset disabled={busy}>
 <label>装备名称<input required maxLength={100} value={draft.name} onChange={e=>d({...draft,name:e.target.value})}/></label>
 <label>商品链接<div className="inline"><input placeholder="粘贴商品链接或分享文案" type="url" pattern="https?://.+" value={draft.url} onChange={e=>{let url=e.target.value.match(/https?:\/\/[^\s，。！【】<>]+/i)?.[0]||e.target.value.trim();d({...draft,url,estimate:'',ref:'',image:'',price:null});h('')}}/><button type="button" onClick={()=>read(draft)}>读取商品</button></div></label>
 {hint&&<small>{hint}</small>}
 <div className="inline"><Photo i={draft}/><label>商品图片网址<input type="url" placeholder="可手动填写" pattern="https?://.+" value={draft.image} onChange={e=>d({...draft,image:e.target.value})}/></label></div>
 <div className="inline"><label>参考价格（元）<input type="text" inputMode="decimal" placeholder="例如 100 或 100-200" value={draft.price??''} onChange={e=>d({...draft,estimate:'',ref:'',price:e.target.value===''?null:e.target.value})}/></label><label>优先级<div className="sel"><select value={draft.p} onChange={e=>d({...draft,p:+e.target.value})}>{kinds.map((s,j)=><option value={j} key={j}>P{j} {s}</option>)}</select><ChevronDown size={16}/></div></label></div>
 <label>备注 · 为什么买<textarea rows={3} maxLength={500} value={draft.note} onChange={e=>d({...draft,note:e.target.value})}/></label>
 <div className="inline">{exists&&<button className="delete" type="button" onClick={()=>{if(confirm('确定删除这件装备？'))save(items.filter(i=>i.id!==draft.id))}}><Trash2/>删除</button>}<button className="primary" disabled={!draft.name.trim()}>保存</button></div>
 </fieldset></form>}
 </dialog>{toast&&<div className="toast" role="status">{toast}</div>}</>
}
