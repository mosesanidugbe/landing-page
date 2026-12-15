import type {ReactNode} from "react";
export function Kicker({index,children}:{index?:string;children:ReactNode}){return <p className="kicker">{index&&<span>{index} /</span>}{children}</p>;}
export function SectionHeading({index,label,children}:{index:string;label:string;children:ReactNode}){return <div><Kicker index={index}>{label}</Kicker><h2>{children}</h2></div>;}
