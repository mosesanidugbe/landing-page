import {ArrowUp,ArrowUpRight} from "lucide-react";
import {Header} from "../components/header";
import {Brand} from "../components/brand";
import {nav} from "../lib/content";
import {About,Hero} from "../sections/introductions";
import {Opportunities} from "../sections/opportunities";
import {Farms,Gallery,Process} from "../sections/farms";
import {Estimator} from "../sections/estimator";
import {Faq} from "../sections/faq";
import {Contact} from "../sections/contact";

export default function Home(){
  return <div id="top">
    <a href="#main" className="skip">Skip to content</a>
    <Header/>
    <main id="main" tabIndex={-1}><Hero/><About/><Opportunities/><Farms/><Process/><Estimator/><Gallery/><Faq/><Contact/></main>
    <footer className="footer"><div className="wrap">
      <div className="footer-top"><div><Brand/><p>Land ownership and managed cultivation, explained through a fictional portfolio project.</p></div><nav aria-label="Footer">{nav.map(([label,id])=><a key={id} href={`#${id}`}>{label}</a>)}<a href="#estimator">Estimator <ArrowUpRight size={13}/></a><a href="#gallery">Farm gallery</a></nav><a className="back-top" href="#top" aria-label="Back to top"><ArrowUp size={21}/></a></div>
      <div className="footer-meta"><span>© {new Date().getUTCFullYear()} TerraVale</span><span>Fictional brand. No real investment offers, enquiries or affiliation.</span></div>
    </div></footer>
  </div>;
}
