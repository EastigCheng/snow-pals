const ids:Record<string,string>={
 '7GeEYGsLFAI':'65cb2ec00000000011005eb9',
 '79rvOwYLGAz':'6adcb59e0000000024039338',
 '2GgHPCZYNpp':'6b2125da000000000a03d612'
}
export function noteId(url:string){
 const path=new URL(url).pathname.replace(/\/+$/,'')
 const short=path.match(/^\/o\/([\w-]+)$/)?.[1]
 return (short&&ids[short])||path.match(/\/(?:explore|discovery\/item)\/([a-f0-9]{24})$/i)?.[1]?.toLowerCase()||path
}
