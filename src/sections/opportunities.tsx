"use client";
import {useRef,useState,type KeyboardEvent} from "react";
import Image from "next/image";
import {LazyMotion,domAnimation,MotionConfig,m,useReducedMotion} from "motion/react";
import {ArrowUpRight,Check} from "lucide-react";
import {models,modelIds,type Model} from "../lib/content";
import {SectionHeading} from "../components/section";

export function Opportunities(){
  const [current,setCurrent]=useState<Model>("own");
  const tabs=useRef<(HTMLButtonElement|null)[]>([]);
  const less=useReducedMotion();
  const item=models[current];
  function onKeys(event:KeyboardEvent<HTMLButtonElement>,i:number){
    const index=event.key==="Home"?0:event.key==="End"?2:event.key==="ArrowRight"?(i+1)%3:event.key==="ArrowLeft"?(i+2)%3:null;
    if(index===null)return;
    event.preventDefault();setCurrent(modelIds[index]);tabs.current[index]?.focus();
  }
  return <section id="opportunities" tabIndex={-1} className="section opportunities">
    <div className="wrap">
      <div className="section-intro"><SectionHeading index="02" label="WAYS TO PARTICIPATE">Choose how<br/><em>you take part.</em></SectionHeading><p>Three distinct arrangements. Start with land, with a growing season, or with both. You don’t have to commit to one to explore the differences.</p></div>
      <div role="tablist" aria-label="Participation models" className="model-tabs">
        {modelIds.map((id,i)=><button key={id} ref={el=>{tabs.current[i]=el;}} type="button" role="tab" id={`tab-${id}`} aria-controls="model-panel" aria-selected={current===id} tabIndex={current===id?0:-1} onKeyDown={e=>onKeys(e,i)} onClick={()=>setCurrent(id)}><small>0{i+1}</small>{models[id].name}</button>)}
      </div>
      <LazyMotion features={domAnimation} strict><MotionConfig reducedMotion="user">
        <div id="model-panel" role="tabpanel" aria-labelledby={`tab-${current}`} tabIndex={0} className="model-panel">
          <m.div key={current} className="model-grid" initial={less?false:{opacity:0,y:6}} animate={{opacity:1,y:0}} transition={{duration:.22}}>
            <div className="model-copy">
              <p className="kicker">{item.label}</p><h3>{item.title}</h3><p>{item.description}</p>
              <ul>{item.includes.map(value=><li key={value}><Check size={16} aria-hidden="true"/>{value}</li>)}</ul>
              <a className="text-link" href={`?model=${current}#estimator`} onClick={e=>{
                if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();
                const url=new URL(location.href);url.searchParams.set("model",current);url.hash="estimator";
                history.pushState(null,"",url);
                window.dispatchEvent(new Event("terravale:model"));
                document.getElementById("estimator")?.scrollIntoView();
                document.getElementById("estimator")?.focus({preventScroll:true});
              }}>Estimate this model <ArrowUpRight size={17}/></a>
            </div>
            <figure className="photo-frame model-photo"><Image src={item.image} alt={item.alt} fill sizes="(min-width: 900px) 48vw, 92vw"/></figure>
          </m.div>
        </div>
      </MotionConfig></LazyMotion>
    </div>
  </section>;
}
