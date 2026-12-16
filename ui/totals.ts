import type {Item} from './gear'
export function bounds(value:number|string|null):[number,number]|null{
 if(value===null||value==='')return null
 const match=String(value).trim().match(/^(\d+(?:\.\d{1,2})?)(?:\s*[-~～至]\s*(\d+(?:\.\d{1,2})?))?$/)
 if(!match)return null
 const low=Number(match[1]),high=Number(match[2]??match[1])
 return low<=high&&high<=9999999?[low,high]:null
}
export function totals(items:Pick<Item,'p'|'price'>[],tab:number){
 const priority=tab<0?0:tab
 let a=0,b=0,c=0,d=0
 for(const item of items){
  const v=bounds(item.price);if(!v)continue
  const low=Math.round(v[0]*100),high=Math.round(v[1]*100)
  c+=low;d+=high;if(item.p===priority){a+=low;b+=high}
 }
 return {priority,subtotal:a/100,subtotalMax:b/100,total:c/100,totalMax:d/100}
}
