"use client";
import {useEffect,useState} from "react";
import {useReducedMotion,LazyMotion,domAnimation,m} from "motion/react";
import {Calculator,RotateCcw} from "lucide-react";
import {models,modelIds,crops,cropIds,type Crop,type Model} from "../lib/content";
import {defaults,estimate,naira,plot} from "../lib/estimate";
import {SectionHeading} from "../components/section";

export function Estimator(){
  const [model,setModel]=useState<Model>(defaults.model);
  const [crop,setCrop]=useState<Crop>(defaults.crop);
  const [size,setSize]=useState(String(defaults.area));
  const reduce=useReducedMotion();
  useEffect(()=>{
    function update(){
      const value=new URLSearchParams(location.search).get("model");
      if(value&&Object.hasOwn(models,value))setModel(value as Model);
      else setModel(defaults.model);
    }
    update();
    window.addEventListener("terravale:model",update);
    window.addEventListener("popstate",update);
    return ()=>{window.removeEventListener("terravale:model",update);window.removeEventListener("popstate",update);};
  },[]);
  const area=Number(size);
  const breakdown=estimate({model,crop,area});
  const slider=breakdown?area:Math.min(plot.max,Math.max(plot.min,Number.isFinite(area)?area:plot.defaultSize));
  return <section id="estimator" tabIndex={-1} className="section estimator"><div className="wrap">
    <div className="section-intro"><SectionHeading index="05" label="PARTICIPATION ESTIMATOR">See what goes<br/><em>into the cost.</em></SectionHeading><p>Change the model, crop or plot size to compare the illustrative cost of land and one managed growing cycle.</p></div>
    <div className="calculator">
      <div className="estimate-controls">
        <div className="estimate-header"><span><Calculator size={19} aria-hidden="true"/> Build a scenario</span><button type="button" className="reset" onClick={()=>{
          setModel(defaults.model);setCrop(defaults.crop);setSize(String(defaults.area));
          const url=new URL(location.href);url.searchParams.delete("model");history.replaceState(null,"",url);
        }}><RotateCcw size={15}/> Reset</button></div>
        <div className="estimate-selects">
          <div><label htmlFor="estimate-model">Participation model</label><select id="estimate-model" value={model} onChange={e=>setModel(e.target.value as Model)}>{modelIds.map(id=><option key={id} value={id}>{models[id].name}</option>)}</select></div>
          <div><label htmlFor="estimate-crop">Crop</label><select id="estimate-crop" aria-describedby="crop-help" value={model==="own"?"":crop} disabled={model==="own"} onChange={e=>setCrop(e.target.value as Crop)}>{model==="own"?<option value="">Not needed for Own</option>:cropIds.map(id=><option key={id} value={id}>{crops[id].name}</option>)}</select></div>
        </div>
        <p id="crop-help" className="hint">{model==="own"?"Land ownership does not include cultivation.":"Cultivation is estimated for one growing cycle."}</p>
        <div className="area-row"><label htmlFor="plot-size">Plot size (m²)</label><input id="plot-size" aria-invalid={!breakdown} aria-describedby={breakdown?"area-help":"area-help area-error"} type="number" inputMode="numeric" min={plot.min} max={plot.max} step={plot.step} value={size} onChange={e=>setSize(e.target.value)}/></div>
        <input aria-label="Adjust plot size in square metres" className="plot-slider" type="range" min={plot.min} max={plot.max} step={plot.step} value={slider} onChange={e=>setSize(e.target.value)}/>
        <p id="area-help" className="range-label"><span>250 m²</span><span>5,000 m²</span></p>
        {!breakdown&&<p id="area-error" className="error">Enter 250 to 5,000 m² in steps of 250.</p>}
      </div>
      <div className="estimate-result">
        <p className="kicker">ILLUSTRATIVE BREAKDOWN / NGN</p>
        <dl><div><dt>Land acquisition</dt><dd>{breakdown?(model==="grow"?"Not included":naira.format(breakdown.land)):"—"}</dd></div><div><dt>Cultivation management</dt><dd>{breakdown?(model==="own"?"Not included":naira.format(breakdown.cultivation)):"—"}</dd></div></dl>
        <div className="estimate-total"><span>Estimated total</span><output aria-live="polite" aria-atomic="true"><LazyMotion features={domAnimation} strict><m.span key={breakdown?.total??"invalid"} initial={reduce?false:{opacity:0,y:4}} animate={{opacity:1,y:0}} transition={{duration:.18}}>{breakdown?naira.format(breakdown.total):"—"}</m.span></LazyMotion></output></div>
        <p className="estimate-disclaimer">Fictional demo prices only. Not a quote, investment offer, or forecast of returns.</p>
      </div>
    </div>
  </div></section>;
}
