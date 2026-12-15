"use client";
import {useSyncExternalStore,useRef,useState,type FormEvent} from "react";
import {ArrowUpRight,CheckCircle2} from "lucide-react";
import {modelIds,models} from "../lib/content";
import {validateEnquiry,type Enquiry} from "../lib/enquiry";
import {SectionHeading} from "../components/section";

const fields = [
  {key:"name",label:"Full name",type:"text",autocomplete:"name",placeholder:"e.g. Ada Okafor",max:100},
  {key:"email",label:"Email address",type:"email",autocomplete:"email",placeholder:"you@example.com",max:254},
  {key:"phone",label:"Phone number (optional)",type:"tel",autocomplete:"tel",placeholder:"e.g. +234…",max:32},
] as const;

const subscribe=()=>()=>{};
const clientReady=()=>true;
const serverReady=()=>false;

export function Contact(){
  const hydrated=useSyncExternalStore(subscribe,clientReady,serverReady);
  const [errors,setErrors]=useState<Partial<Enquiry>>({});
  const [done,setDone]=useState(false);
  const formRef=useRef<HTMLFormElement>(null);
  function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    const form=event.currentTarget;
    const data=new FormData(form);
    const values={name:String(data.get("name")??""),email:String(data.get("email")??""),phone:String(data.get("phone")??""),model:String(data.get("model")??""),message:String(data.get("message")??"")};
    const issue=validateEnquiry(values);
    setErrors(issue);
    const first=Object.keys(issue)[0];
    if(first){setDone(false);requestAnimationFrame(()=>document.getElementById(`enquiry-${first}`)?.focus());return;}
    setDone(true);formRef.current?.reset();
  }
  function clear(field:keyof Enquiry){setDone(false);if(errors[field])setErrors(prev=>({...prev,[field]:undefined}));}
  function props(field:keyof Enquiry){
    return {id:`enquiry-${field}`,name:field,"aria-invalid":Boolean(errors[field]),"aria-describedby":errors[field]?`error-${field}`:undefined,onChange:()=>clear(field)};
  }
  function error(field:keyof Enquiry){return errors[field]?<span className="error" id={`error-${field}`}>{errors[field]}</span>:null;}
  return <section id="contact" tabIndex={-1} className="section contact"><div className="wrap contact-grid">
    <div><SectionHeading index="08" label="CONTACT & ENQUIRIES">Start with<br/><em>a conversation.</em></SectionHeading><p>What would you like to know about owning land or joining a managed growing season?</p><aside><strong>A note for visitors</strong><p>TerraVale is a fictional portfolio project. The form is a demo: no information is sent or saved. Please use sample details.</p></aside></div>
    {/* With JavaScript disabled, the fieldset stays disabled. Never submit details to a URL. */}
    <form ref={formRef} noValidate onSubmit={submit} className="enquiry-form" action="about:blank" method="post">
      <fieldset disabled={!hydrated}><legend>Try a sample enquiry</legend>
        <div className="form-grid grid">
          {fields.map(f=><label key={f.key}>{f.label}<input {...props(f.key)} type={f.type} autoComplete={f.autocomplete} placeholder={f.placeholder} maxLength={f.max} required={f.key!=="phone"}/>{error(f.key)}</label>)}
          <label>Participation model<select {...props("model")} required defaultValue=""><option value="" disabled>Choose a model</option>{modelIds.map(id=><option key={id} value={id}>{models[id].name}</option>)}</select>{error("model")}</label>
          <label className="full">Message<textarea {...props("message")} required minLength={10} maxLength={1500} rows={4} placeholder="What would you like to know?"/>{error("message")}</label>
        </div>
        <button type="submit" className="button button-gold">Try enquiry <ArrowUpRight size={17}/></button>
        <div role="status">{done&&<p className="form-success"><CheckCircle2 size={20}/> Demo complete. Your entries passed validation. No enquiry was sent or saved.</p>}</div>
      </fieldset>
    </form>
  </div></section>;
}
