import type {Metadata} from "next";
import localFont from "next/font/local";
import "./globals.css";

const newsreader = localFont({
  src:[{path:"../fonts/newsreader-normal.woff2",style:"normal",weight:"460"},{path:"../fonts/newsreader-italic.woff2",style:"italic",weight:"460"}],
  variable:"--font-editorial",display:"swap",adjustFontFallback:"Times New Roman",
});
const dmSans = localFont({
  src:"../fonts/dm-sans.woff2",weight:"100 1000",variable:"--font-interface",display:"swap",adjustFontFallback:"Arial",
});

const title="TerraVale | Land & Cultivation";
const description="Explore a fictional agricultural land and managed cultivation programme. Compare participation models and build an illustrative estimate in Nigerian naira.";
export const metadata:Metadata={
  metadataBase:new URL(process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  title,description,
  openGraph:{title,description,siteName:"TerraVale",type:"website",locale:"en_NG"},
};
export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="en-NG" className={`${newsreader.variable} ${dmSans.variable}`}><body>{children}</body></html>;
}
