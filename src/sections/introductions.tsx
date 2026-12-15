import Image, {getImageProps} from "next/image";
import {ArrowDown,ArrowUpRight} from "lucide-react";
import {Kicker,SectionHeading} from "../components/section";
import {Reveal} from "../components/reveal";
export function Hero(){
  const common={alt:"",fill:true,sizes:"100vw",className:"hero-img",fetchPriority:"high" as const,loading:"eager" as const};
  const {props: desktop}=getImageProps({...common,src:"/images/hero.webp",quality:75});
  const {props: mobile}=getImageProps({...common,src:"/images/hero-mobile.webp",quality:70});
  return <>
    <section className="hero" aria-labelledby="hero-title">
      <picture className="hero-photo">
        <source media="(max-width: 690px)" srcSet={mobile.srcSet} sizes={mobile.sizes}/>
        {/* Responsive art direction uses the same Next image optimizer as Image. */}
        <img {...desktop} alt=""/>
      </picture>
      <div className="hero-shade"/>
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <Kicker>LAND OWNERSHIP &amp; MANAGED CULTIVATION</Kicker>
          <h1 id="hero-title">Own the land.<br/><em>Grow your future.</em></h1>
          <p className="hero-summary">A clearer way to take part in agriculture, from owning a plot to following a managed growing season.</p>
          <div className="hero-actions flex flex-wrap">
            <a href="#opportunities" className="button button-gold">Explore opportunities <ArrowUpRight size={18}/></a>
            <a href="#about" className="button button-ghost">Discover TerraVale <ArrowDown size={16}/></a>
          </div>
        </div>
        <div className="hero-foot"><a href="#about" aria-label="Scroll to About TerraVale"><ArrowDown size={16}/> <span>EXPLORE BELOW</span></a><span>FICTIONAL PORTFOLIO CONCEPT</span></div>
      </div>
    </section>
    <div id="hero-end" aria-hidden="true"/>
    <div className="index-strip"><div className="wrap index-inner"><span>THE TERRAVALE FIELD GUIDE</span><div>{["Land ownership","Managed cultivation","Land + cultivation"].map((label,i)=><span className="index-entry" key={label}><small>0{i+1}</small>{label}</span>)}</div></div></div>
  </>;
}
export function About(){
  return <section id="about" tabIndex={-1} className="section wrap about">
    <Reveal className="about-copy">
      <SectionHeading index="01" label="ABOUT TERRAVALE">Good farming starts<br className="desktop-break"/> <em>with a clear plan.</em></SectionHeading>
      <p>Most people don’t need to run a farm themselves to take part in agriculture. TerraVale explores a simpler idea: separate the decision to own land from the decision to manage what grows on it.</p>
      <p>Start with what you want to be involved in. Then get clear about the plot, the season, who does the work and how you’ll follow it.</p>
      <a href="#process" className="text-link">See how it works <ArrowUpRight size={17}/></a>
    </Reveal>
    <Reveal className="about-picture"><figure>
      <div className="photo-frame about-photo"><Image src="/images/planting.webp" fill alt="Hands pressing a young plant into dark soil" sizes="(min-width: 900px) 46vw, 92vw"/></div>
      <figcaption><span>FIELD NOTE / 01</span><span>Every season starts somewhere.</span></figcaption>
    </figure></Reveal>
  </section>;
}
