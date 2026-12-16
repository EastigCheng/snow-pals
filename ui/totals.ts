import type {Item} from './gear'
export function totals(items:Pick<Item,'p'|'price'>[], tab:number){
 const priority=tab<0?0:tab
 let subtotal=0,total=0
 for(const item of items){
  if(item.price===null)continue
  const cents=Math.round(item.price*100)
  total+=cents
  if(item.p===priority)subtotal+=cents
 }
 return {priority,subtotal:subtotal/100,total:total/100}
}
