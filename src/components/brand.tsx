export function BrandMark(){
  return <svg aria-hidden="true" viewBox="0 0 42 42" fill="none" width="42" height="42">
    <path d="M21 2 39 12v18L21 40 3 30V12L21 2Z" stroke="currentColor" strokeWidth="1.2"/>
    <path d="M10 24c5-1 8 1 11 4 3-3 6-5 11-4M10 29c5-1 8 1 11 4 3-3 6-5 11-4M21 26V12m0 7c0-3 3-6 7-6-1 4-3 6-7 6Zm0 3c0-3-3-6-7-6 1 4 3 6 7 6Z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>;
}
export function Brand({onClick}:{onClick?:React.MouseEventHandler<HTMLAnchorElement>}={}){return <a href="#top" onClick={onClick} className="brand" aria-label="TerraVale home"><BrandMark/><span>TerraVale<small>LAND &amp; CULTIVATION</small></span></a>}
