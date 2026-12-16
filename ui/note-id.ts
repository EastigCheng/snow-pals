const ids:Record<string,string>={
 '8qLp74LIVkw':'655776b3000000001b00cd3b',
 'A54ibN29QvL':'67e80862000000001d018fbe',
 '1xlWR1GwStV':'658518ef000000003403cce2',
 '9joSPKzvtWs':'66f6294e000000001b023810',
 '2ES7zyUinMB':'66607f16000000001500a9e0',
 '2CKNElUJsHP':'6714ec1a0000000024014a71',
 'hFRTd9nkqo':'656eaacd00000000070094aa',
 '5rCsPfEaOXE':'65d75ca7000000000b014068',
 '5Fk5PDGqkAV':'65b4d54c000000002b03f220',
 '9BNVMx1fBxd':'65b4e35c00000000100395cb',
 '7GeEYGsLFAI':'65cb2ec00000000011005eb9',
 '79rvOwYLGAz':'6adcb59e0000000024039338',
 '2GgHPCZYNpp':'6b2125da000000000a03d612'
}
export function noteId(url:string){
 const path=new URL(url).pathname.replace(/\/+$/,'')
 const short=path.match(/^\/o\/([\w-]+)$/)?.[1]
 return (short&&ids[short])||path.match(/\/(?:explore|discovery\/item)\/([a-f0-9]{24})$/i)?.[1]?.toLowerCase()||path
}
