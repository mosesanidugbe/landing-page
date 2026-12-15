import Image from "next/image";
import {ArrowDownRight} from "lucide-react";
import {crops,cropIds,journey} from "../lib/content";
import {Reveal} from "../components/reveal";
import {Kicker,SectionHeading} from "../components/section";

export function Farms(){
  return <section id="farms" tabIndex={-1} className="section wrap">
    <Reveal className="section-intro"><SectionHeading index="03" label="OUR CROPS">What grows<br/><em>in the field.</em></SectionHeading><p>Four sample crops for the TerraVale concept. Growing conditions and seasonal plans determine what makes sense for any particular plot.</p></Reveal>
    <div className="crop-grid">{cropIds.map((id,i)=>{
      const crop=crops[id];
      return <article className="crop-card" key={id}>
        <div className="photo-frame crop-photo"><Image src={crop.image} alt={crop.alt} fill sizes="(min-width: 900px) 22vw, 44vw"/><span>0{i+1}</span></div>
        <p className="crop-latin">{crop.latin}</p><h3>{crop.name}</h3>
        <details><summary>Growing notes <ArrowDownRight size={15} aria-hidden="true"/></summary><p>{crop.description}</p></details>
      </article>;
    })}</div>
  </section>;
}
export function Process(){
  return <section className="section process" id="process" tabIndex={-1}><div className="wrap process-grid">
    <Reveal className="process-intro"><SectionHeading index="04" label="HOW IT WORKS">From first look<br/> <em>to field work.</em></SectionHeading><p>Five steps from exploring an idea to seeing what’s happening on the ground.</p><a className="text-link" href="#estimator">Try the estimator <ArrowDownRight size={17}/></a></Reveal>
    <ol className="journey">{journey.map(([title,description],i)=><li key={title}><Reveal className="journey-row"><span aria-hidden="true">0{i+1}</span><div><h3>{title}</h3><p>{description}</p></div></Reveal></li>)}</ol>
  </div></section>;
}
const gallery=[
  {image:"field",alt:"Cultivated rows with farm workers as seen from above",label:"01 / The shape of the land"},
  {image:"greenhouse",alt:"Tomato vines growing in a greenhouse aisle",label:"02 / Under cultivation"},
  {image:"harvest",alt:"A woven basket filled with freshly harvested vegetables",label:"03 / A moment at harvest"}
] as const;
export function Gallery(){
  return <section id="gallery" className="section gallery"><div className="wrap">
    <Reveal className="section-intro"><SectionHeading index="06" label="FARM GALLERY">A closer look <em>at the land.</em></SectionHeading><p>From the geometry of planted rows to the colour of a fresh harvest. These are illustrative photographs, not TerraVale properties.</p></Reveal>
    <div className="gallery-grid">{gallery.map((item,i)=><Reveal key={item.image} className={`gallery-cell gallery-cell-${i}`}><figure>
      <div className="photo-frame"><Image src={`/images/${item.image}.webp`} fill alt={item.alt} sizes={i===0?"(min-width: 850px) 60vw, 94vw":"(min-width: 850px) 32vw, 47vw"}/></div>
      <figcaption>{item.label}</figcaption>
    </figure></Reveal>)}</div>
    <Kicker>IMAGERY / AN ILLUSTRATIVE FIELD JOURNAL</Kicker>
  </div></section>;
}
