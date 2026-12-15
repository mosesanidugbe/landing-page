"use client";
import {useEffect,useRef,type ReactNode} from "react";

// Nothing is hidden at render time. The animation is added only after intersection.
export function Reveal({children,className=""}:{children:ReactNode;className?:string}){
  const ref=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const node=ref.current;
    if(!node || !("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting){node.classList.add("reveal-active");observer.disconnect();}
    },{threshold:0.10});
    observer.observe(node);
    return ()=>observer.disconnect();
  },[]);
  return <div ref={ref} className={className}>{children}</div>;
}
