const originals:Record<string,{title:string,id:string,message:string}>= {
 'https://e.tb.cn/h.jvkS9bZt9wPcrWE?tk=079b6nRNPwo':{title:'沿寿LIFE南非醉茄PLUS留兰香提取物舒缓压力情绪专注力睡眠皮质醇',id:'',message:'【淘宝】https://e.tb.cn/h.jvkS9bZt9wPcrWE?tk=079b6nRNPwo HU108 「沿寿LIFE南非醉茄PLUS留兰香提取物舒缓压力情绪专注力睡眠皮质醇」'},
 "https://e.tb.cn/h.jEIWGgp1YzAHGUp?tk=sTPS6nW59cp": {"title": "EJEAS爱骑仕S2雪鹰滑雪对讲机蓝牙滑雪耳机Mesh户外运动对讲机", "id": "", "message": "【淘宝】限时淘金币抵1.0元 https://e.tb.cn/h.jEIWGgp1YzAHGUp?tk=sTPS6nW59cp CZ009 「EJEAS爱骑仕S2雪鹰滑雪对讲机蓝牙滑雪耳机Mesh户外运动对讲机」"},
 "https://qr.1688.com/s/kIrN1g20": {
  "title": "跨境滑雪袜男加厚长筒女防滑压缩袜儿童保暖雪地袜毛巾底运动袜子",
  "id": "",
  "message": "【跨境滑雪袜男加厚长筒女防滑压缩袜儿童保暖雪地袜毛巾底运动袜子】复制￥PJW3uHq80gyar￥，打开【手机阿里】或【支付宝-点首页进行搜索】查看：https://qr.1688.com/s/kIrN1g20 CZ3841"
 },
 "https://e.tb.cn/h.jFZeJRvqXkBFC8q?tk=uIT56nXLc4U": {
  "title": "【新品升级】Antspro XRD滑雪护具护臀护膝内穿防摔护臀裤男女款",
  "id": "727582473418",
  "message": "【淘宝】https://e.tb.cn/h.jFZeJRvqXkBFC8q?tk=uIT56nXLc4U CZ009 「【新品升级】Antspro XRD滑雪护具护臀护膝内穿防摔护臀裤男女款」"
 },
 "https://e.tb.cn/h.jvVRgydasUGW7b1?tk=9XRT6nXpKCF": {
  "title": "propro滑雪护膝护肘装备男女越野骑行机车运动防摔护具套装",
  "id": "35596404616",
  "message": "【淘宝】https://e.tb.cn/h.jvVRgydasUGW7b1?tk=9XRT6nXpKCF MF287 「propro滑雪护膝护肘装备男女越野骑行机车运动防摔护具套装」"
 },
 "https://e.tb.cn/h.jFZfXjfAOIZKVfr?tk=PDFk6nXK6ZS": {
  "title": "南恩NANEND滑雪眼镜感光变色开窗雪镜单双板装备户外护目镜NG22",
  "id": "880833874360",
  "message": "【淘宝】https://e.tb.cn/h.jFZfXjfAOIZKVfr?tk=PDFk6nXK6ZS HU287 「南恩NANEND滑雪眼镜感光变色开窗雪镜单双板装备户外护目镜NG22」"
 },
 "https://e.tb.cn/h.jEqNAIA4e3rsfyB?tk=cxc46nXqKHb": {
  "title": "雪否 黑色单板滑雪裤雪否防水防风潮款宽松版oversize平价雪裤",
  "id": "694707866237",
  "message": "【淘宝】https://e.tb.cn/h.jEqNAIA4e3rsfyB?tk=cxc46nXqKHb CZ321 「雪否 黑色单板滑雪裤雪否防水防风潮款宽松版oversize平价雪裤」"
 },
 "https://e.tb.cn/h.jvVQWXh7B47EwpD?tk=7HkK6nXqkz9": {
  "title": "REV锐伍F3滑雪头盔帽亚洲头型MIPS单双板男女装饰耳朵儿童碳纤维",
  "id": "682956351951",
  "message": "【淘宝】https://e.tb.cn/h.jvVQWXh7B47EwpD?tk=7HkK6nXqkz9 HU926 「REV锐伍F3滑雪头盔帽亚洲头型MIPS单双板男女装饰耳朵儿童碳纤维」"
 },
 "https://e.tb.cn/h.jFZ59uLTPgMMw8y?tk=paFE6nXJvdD": {
  "title": "黑犀UD版滑雪护甲上衣单板双板软护甲护背护肩护胸护肘护手加厚",
  "id": "583667550546",
  "message": "【淘宝】https://e.tb.cn/h.jFZ59uLTPgMMw8y?tk=paFE6nXJvdD tG-#22>lD 「黑犀UD版滑雪护甲上衣单板双板软护甲护背护肩护胸护肘护手加厚」"
 }
}
export function destination(url:string,resolved?:string){
 let u:URL
 try{u=new URL(url)}catch{return null}
 if(u.protocol!=='https:'||u.username||u.password||u.port)return null
 const original=originals[url]
 const item=original&&resolved&&/^\d{8,16}$/.test(resolved)&&!original.id?{...original,id:resolved}:original
 const common={message:item?.message||url,title:item?.title||'',id:item?.id||''}
 if(/(^|\.)(tb\.cn|taobao\.com|tmall\.com)$/.test(u.hostname))
  return {...common,name:'淘宝',web:item?.id?'https://item.taobao.com/item.htm?id='+item.id:url,deep:item?.id?'taobao://item.taobao.com/item.htm?id='+item.id:'tbopen://m.taobao.com/tbopen/index.html?action=ali.open.nav&module=h5&h5Url='+encodeURIComponent(url)}
 if(/(^|\.)1688\.com$/.test(u.hostname))
  return {...common,name:'1688',web:url,deep:item?'wireless1688://':'wireless1688://'+url.slice(8)}
 return null
}
export const inWechat=(ua:string)=>/MicroMessenger|wxwork/i.test(ua)
export function copyProduct(url:string){
 const input=document.createElement('textarea')
 const previous=document.activeElement as HTMLElement|null
 input.value=url
 input.readOnly=true
 input.style.cssText='position:fixed;top:0;left:0;opacity:0;font-size:16px'
 const parent=document.querySelector('dialog[open]')||document.body
 parent.appendChild(input)
 let copied=false
 try{
 input.focus({preventScroll:true})
 input.select()
 input.setSelectionRange(0,url.length)
 copied=document.execCommand('copy')
 }catch{}finally{input.remove();previous?.focus({preventScroll:true})}
 if(copied)return Promise.resolve(true)
 try{return navigator.clipboard.writeText(url).then(()=>true,()=>false)}catch{return Promise.resolve(false)}
}
