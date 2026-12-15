"use client";
import {useEffect,useRef,useState} from "react";
import {ArrowUpRight} from "lucide-react";
import {Brand} from "./brand";
import {nav} from "../lib/content";

export function Header(){
  const [solid,setSolid]=useState(false);
  const [open,setOpen]=useState(false);
  const [closing,setClosing]=useState(false);
  const dialog=useRef<HTMLDialogElement>(null);
  const trigger=useRef<HTMLButtonElement>(null);
  const timer=useRef<number|undefined>(undefined);
  const destination=useRef<string|null>(null);
  useEffect(()=>{
    const marker=document.getElementById("hero-end");
    if(!marker)return;
    const observer=new IntersectionObserver(([entry])=>setSolid(entry.boundingClientRect.top<75),{rootMargin:"-75px 0px 0px 0px"});
    observer.observe(marker);
    return ()=>observer.disconnect();
  },[]);
  function finish(){
    dialog.current?.close();setOpen(false);setClosing(false);
    if(destination.current==="top") document.querySelector<HTMLAnchorElement>(".header .brand")?.focus({preventScroll:true});
    if(destination.current){
      document.getElementById(destination.current)?.focus({preventScroll:true});
      destination.current=null;
    }else if(trigger.current?.getClientRects().length) trigger.current.focus();
  }
  function close(){
    if(closing || !dialog.current?.open)return;
    if(matchMedia("(prefers-reduced-motion: reduce)").matches){finish();return;}
    setClosing(true);timer.current=window.setTimeout(finish,260);
  }
  function show(){destination.current=null;dialog.current?.showModal();setOpen(true);}
  useEffect(()=>{
    if(!open) return;
    const before=document.documentElement.style.overflow;
    document.documentElement.style.overflow="hidden";
    const media=matchMedia("(min-width: 1024px)");
    const dismiss=()=>{if(media.matches){dialog.current?.close();setOpen(false);setClosing(false);window.clearTimeout(timer.current);}};
    media.addEventListener("change",dismiss);
    return ()=>{document.documentElement.style.overflow=before;media.removeEventListener("change",dismiss);window.clearTimeout(timer.current);};
  },[open]);
  function visit(event:React.MouseEvent<HTMLAnchorElement>,id:string){
    if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    event.preventDefault();
    // Let the modal release scroll lock first; the browser handles the anchor afterward.
    destination.current=id;
    const go=()=>{location.hash=id;};
    if(matchMedia("(prefers-reduced-motion: reduce)").matches){close();go();}
    else {close();window.setTimeout(go,275);}
  }
  return <header className={`header ${solid?"header-solid":""}`}>
    <div className="wrap header-inner">
      <Brand/>
      <nav aria-label="Primary" className="desktop-nav">{nav.map(([label,id])=><a key={id} href={`#${id}`}>{label}</a>)}</nav>
      <a href="#contact" className="header-cta">Make an enquiry <ArrowUpRight size={16}/></a>
      <button type="button" ref={trigger} className="menu-toggle" aria-expanded={open} aria-controls="mobile-nav" aria-label="Open navigation" onClick={show}><span/><span/></button>
    </div>
    <dialog id="mobile-nav" ref={dialog} aria-label="Mobile navigation" className={`drawer ${closing?"drawer-closing":""}`} onCancel={e=>{e.preventDefault();close();}} onClick={e=>{if(e.target===e.currentTarget){const r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close();}}}>
      <div className="drawer-top"><Brand onClick={e=>visit(e,"top")}/><button type="button" autoFocus className={`menu-toggle ${closing?"":"menu-cross"}`} aria-label="Close navigation" onClick={close}><span/><span/></button></div>
      <nav aria-label="Mobile" className="drawer-links">{nav.map(([label,id],i)=><a key={id} href={`#${id}`} onClick={e=>visit(e,id)}><small>0{i+1}</small>{label}<ArrowUpRight size={20}/></a>)}</nav>
      <a className="button button-dark" href="#contact" onClick={e=>visit(e,"contact")}>Make an enquiry <ArrowUpRight size={17}/></a>
      <p className="drawer-foot">TERRAVALE / FICTIONAL PORTFOLIO PROJECT</p>
    </dialog>
  </header>;
}
