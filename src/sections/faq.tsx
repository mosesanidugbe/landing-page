"use client";
import {useState} from "react";
import {Plus} from "lucide-react";
import {questions} from "../lib/content";
import {SectionHeading} from "../components/section";
export function Faq(){
  const [active,setActive]=useState<number|null>(0);
  return <section id="faq" tabIndex={-1} className="section wrap faq-grid">
    <div><SectionHeading index="07" label="COMMON QUESTIONS">Before you<br/><em>get started.</em></SectionHeading><p>A few practical things to know about the three participation models.</p></div>
    <div className="faq-list">{questions.map(([q,a],i)=>{
      const expanded=active===i;
      return <div className="faq-item" key={q}>
        <h3><button type="button" aria-expanded={expanded} aria-controls={`faq-${i}`} onClick={()=>setActive(expanded?null:i)}>{q}<Plus size={20} aria-hidden="true"/></button></h3>
        <div id={`faq-${i}`} inert={!expanded} aria-hidden={!expanded} className={`faq-answer ${expanded?"faq-expanded":""}`}><div><p>{a}</p></div></div>
      </div>;
    })}</div>
  </section>;
}
