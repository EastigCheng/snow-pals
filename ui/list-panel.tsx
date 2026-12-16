import type {ReactNode} from 'react'
type Props={icon:ReactNode,title:string,count:string,summary?:ReactNode,controls?:ReactNode,columns?:string[],children:ReactNode}
export default function ListPanel({icon,title,count,summary,controls,columns,children}:Props){
 return <section className={controls?"panel":"panel simpleList"} aria-label={title}>
  <div className="top"><h2>{icon}{title}<small>{count}</small></h2>{summary}</div>
  {controls}
  {columns&&<div className="row head">{columns.map(col=><span key={col}>{col}</span>)}</div>}
  {children}
 </section>
}
