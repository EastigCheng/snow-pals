let previews={}
function xhs(text){
 const match=text.match(/https?:\/\/(?:[\w-]+\.)*(?:xiaohongshu\.com|xhslink\.com|rednote\.com)\/[^\s，。！？【】<>「」]+/i)
 if(!match)return ''
 try{
 const u=new URL(match[0].replace(/[),.]+$/,''))
 if(u.port||!u.pathname.slice(1))return ''
 u.protocol='https:'
 return u.href
 }catch{return ''}
}
function drawNotes(){
 const list=db.notes||[]
 $('noteCount').textContent='共 '+list.length+' 条'
 $('noteGrid').innerHTML=list.map((n,i)=>{
 const p=previews[n.url]||{},img=n.cover||p.cover
 const title=n.title||p.title||'单板入门视频 '+String(i+1).padStart(2,'0')
 return '<a class="lesson" rel="noreferrer" href="'+esc(xhs(n.url))+'"><div class="poster"><span>❄</span><b>NO. '+String(i+1).padStart(2,'0')+'</b>'+(img?'<img loading="lazy" referrerpolicy="no-referrer" src="'+esc(img)+'" onerror="this.remove()" alt="">':'')+'<i>▶</i></div><strong>'+esc(title)+'</strong><small>小红书 ↗</small></a>'
 }).join('')
}
function noteEditor(){
 $('notesEdit').innerHTML=(db.notes||[]).map((n,i)=>'<details class="entry"><summary>'+esc(n.title||previews[n.url]?.title||'小红书笔记 '+(i+1))+'</summary><label>标题（可选）<input data-title="'+i+'" value="'+esc(n.title)+'" placeholder="留空时自动读取"></label><label>补充封面<input type="file" accept="image/*" data-photo="'+i+'"></label><a href="'+esc(xhs(n.url))+'" rel="noreferrer" target="_blank">查看原文 ↗</a> <button type="button" data-delete="'+i+'">移除</button></details>').join('')
}
$('notesEdit').oninput=e=>{
 const i=e.target.dataset.title
 if(i!=null)db.notes[i].title=e.target.value.trim()
}
$('notesEdit').onchange=async e=>{
 const i=e.target.dataset.photo
 if(i==null||!e.target.files[0])return
 const n=db.notes[i]
 try{
 const img=await createImageBitmap(e.target.files[0]),c=document.createElement('canvas')
 c.width=480;c.height=640
 const scale=Math.max(480/img.width,640/img.height),w=img.width*scale,h=img.height*scale
 c.getContext('2d').drawImage(img,(480-w)/2,(640-h)/2,w,h)
 img.close()
 n.cover=c.toDataURL('image/jpeg',.8)
 $('tip').textContent='封面已添加，请保存并发布'
 drawNotes()
 }catch{$('tip').textContent='无法读取图片，请选择 JPG 或 PNG'}
}
$('notesEdit').onclick=e=>{
 const i=e.target.dataset.delete
 if(i==null)return
 db.notes.splice(+i,1);noteEditor();drawNotes()
}
$('makeNote').onclick=()=>{
 const input=$('noteInput'),url=xhs(input.value)
 if(!url){$('tip').textContent='请粘贴小红书笔记链接或分享文案';return}
 db.notes??=[]
 if(db.notes.some(n=>n.url===url)){$('tip').textContent='这条链接已添加';return}
 const title=input.value.split(/https?:\/\//)[0].split(/\s*\|\s*小红书|\s*发布了[一条篇]+笔记|复制后打开/)[0].trim().slice(0,100)
 db.notes.push({url,title});input.value='';noteEditor();drawNotes()
 $('tip').textContent='已生成卡片。保存并发布后自动读取公开标题和封面，未读到时可展开补充。'
}
