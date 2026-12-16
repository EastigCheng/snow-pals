export function validMiniLink(value:unknown):value is string {
 if(typeof value!=='string'||value.length>1500)return false
 if(value==='')return true
 try{
 const u=new URL(value)
 return u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&['wxaurl.cn','wxmpurl.cn'].includes(u.hostname)&&u.pathname.length>1
 }catch{return false}
}
