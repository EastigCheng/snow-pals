export type Item={id:number,name:string,note:string,p:number,url:string,image:string,price:number|string|null,estimate?:string,ref?:string,taobaoId?:string}
export const baseLayer:Item={
 id:5,name:'滑雪速干衣',p:0,price:124.1,estimate:'截图限时价',image:'',
 note:'贴身穿在雪服里面，滑出汗后能更快排湿，坐缆车时也少些湿冷感。',
 url:'https://mobile.yangkeduo.com/goods2.html?ps=ShoJowIFYq'
}
export const initial:Item[]=[
 {
  "id": 0,
  "name": "滑雪手套（自带护板）",
  "note": "自带可拆卸护板，手掌双层耐磨，清单里不再单独算护腕。",
  "p": 0,
  "price": 68.7,
  "estimate": "图示双人拼单价",
  "image": "",
  "url": "https://mobile.yangkeduo.com/goods.html?ps=VRUfDGjYJg"
 },
 {
  "id": 1,
  "name": "中兴球加厚长筒滑雪袜",
  "p": 0,
  "price": 14,
  "note": "长筒盖过雪鞋口，脚底有加厚毛圈。单买一双按 14 元算。",
  "image": "",
  "url": "https://qr.1688.com/s/kIrN1g20",
  "estimate": "1 双起批价"
 },
 baseLayer,
 {
  "id": 2,
  "name": "Antspro XRD 护臀裤",
  "p": 0,
  "price": 468,
  "note": "内穿防摔，买前确认选的是护臀款，避免和护膝重复。",
  "image": "https://img.alicdn.com/bao/uploaded/i1/2843205847/O1CN01RwlODg2laKH2vH2e_!!2843205847.jpg",
  "url": "https://e.tb.cn/h.jFZeJRvqXkBFC8q?tk=uIT56nXLc4U",
  "estimate": "同系列参考",
  "ref": "https://www.taouq.com/id-Q0mxGX0kcQtB00dQK6OiXXouatQ-k5v00GfRRMjnJpVh3/"
 },
 {
  "id": 3,
  "name": "Propro 护膝护肘套装",
  "p": 0,
  "price": 88,
  "note": "练前刃时经常跪到雪上，下单前看清单件或套装。",
  "image": "https://img.alicdn.com/bao/uploaded/i1/595437127/TB24YlnzH4npuFjSZFmXXXl4FXa_!!595437127.jpg",
  "url": "https://e.tb.cn/h.jvVRgydasUGW7b1?tk=9XRT6nXpKCF",
  "estimate": "同名商品参考",
  "ref": "https://www.taouq.com/id-ZXwKmNPs6tPDjJyyK8iBw0FVt6-XNReeAC4BVnXZbHw/"
 },
 {
  "id": 20,
  "name": "单板雪鞋",
  "p": 1,
  "note": "可以优先考虑购买。舒服的雪鞋能大大提升滑行体验和效率。",
  "url": "",
  "price": null,
  "image": ""
 },
 {
  "id": 18,
  "name": "触屏手套内胆",
  "note": "戴在滑雪手套里面。摘下外层手套操作手机时，手上还能留一层。",
  "p": 1,
  "price": 8.15,
  "url": "https://mobile.yangkeduo.com/goods2.html?ps=oWse2ArySm",
  "image": "",
  "estimate": "图示双人拼单价"
 },
 {
  "id": 19,
  "name": "字母针织帽",
  "note": "滑完雪摘下头盔后戴，保暖也方便整理头发。",
  "p": 1,
  "price": 8.14,
  "url": "https://mobile.yangkeduo.com/goods2.html?ps=DPkF0K6dju",
  "image": "",
  "estimate": "图示双人拼单价"
 },
 {
  "id": 6,
  "name": "南恩 NG22 感光变色雪镜",
  "p": 1,
  "price": 332.5,
  "note": "下单选「全天候感光变色」款。光线变强时镜片变深，商品图标注透光率从 73% 降至 7%。",
  "image": "",
  "url": "https://e.tb.cn/h.jFZfXjfAOIZKVfr?tk=PDFk6nXK6ZS",
  "estimate": "平台加补后起价"
 },
 {
  "id": 12,
  "name": "雪否 黑色宽松雪裤",
  "p": 2,
  "price": 389,
  "note": "可先租。买时穿好护臀、护膝再试，蹲下不紧绷。",
  "image": "https://img.alicdn.com/bao/uploaded/i3/873829478/O1CN016PyO922Jsz4B7Q2v6_!!873829478.jpg",
  "url": "https://e.tb.cn/h.jEqNAIA4e3rsfyB?tk=cxc46nXqKHb",
  "estimate": "同品牌加绒款参考",
  "ref": "https://www.taouq.com/id-JRXR9zMsRtqrY4VbvWsXNGUvta-p3j775c22YAqRy6Sk/"
 },
 {
  "id": 10,
  "name": "REV 锐伍 F3 头盔",
  "p": 2,
  "price": 688,
  "note": "头盔一定要戴，可以先租。选购时确认 MIPS 版本和尺码。",
  "image": "https://img.alicdn.com/bao/uploaded/i3/2807585262/O1CN01CIBLtf1ok3Fa6bjtf_!!2807585262.jpg_500x500q90.jpg",
  "url": "https://e.tb.cn/h.jvVQWXh7B47EwpD?tk=7HkK6nXqkz9",
  "estimate": "同型号参考",
  "ref": "https://tao.hvcis.com/goods-qz492PyT2t4Om3A7xkcg3otWt0-ejZ00KFXrPmmxN4id.html"
 },
 {
  "id": 16,
  "name": "黑犀 UD 滑雪护甲",
  "p": 1,
  "price": 358,
  "note": "护背、护肩和护肘，搭配其他护具时留意肘部是否重叠。",
  "image": "https://img.alicdn.com/bao/uploaded/i4/39383686/O1CN01Amia1z1d6EuhgDIl2_!!39383686.jpg",
  "url": "https://e.tb.cn/h.jFZ59uLTPgMMw8y?tk=paFE6nXJvdD",
  "estimate": "同名商品参考",
  "ref": "https://www.taouq.com/id-JvYNM5BuRtqrnAXNa8cXXjCvta-RWRNNzu2M3RrMQkhYR/"
 },
 {
  "id": 21,
  "name": "爱骑仕 EJEAS S2 雪鹰滑雪对讲机",
  "p": 2,
  "note": "图中为马年限定款（半盔）。和雪友分开滑时方便联络，下单前确认头盔款式。",
  "url": "https://e.tb.cn/h.jEIWGgp1YzAHGUp?tk=sTPS6nW59cp",
  "price": 900,
  "image": ""
 },
 {
  "id": 22,
  "name": "单板雪板",
  "p": 2,
  "note": "初学可以先租，试过不同长度和软硬度再决定买哪块。",
  "url": "",
  "price": null,
  "image": ""
 },
 {
  "id": 23,
  "name": "单板固定器",
  "p": 2,
  "note": "租板时先确认是否包含固定器，再请店员按雪鞋尺码和站姿调好。",
  "url": "",
  "price": null,
  "image": ""
 }
]
