import "./globals.css";
import { Bricolage_Grotesque, IBM_Plex_Sans } from "next/font/google";
const head = Bricolage_Grotesque({ subsets:["latin"], variable:"--head" });
const body = IBM_Plex_Sans({ subsets:["latin"], weight:["400","500","600"], variable:"--body" });
export const metadata = { title:"Civil PYQ Practice", description:"Topic-wise civil engineering objective questions with worked solutions" };
export default function RootLayout({ children }) {
  return <html lang="en"><body className={`${head.variable} ${body.variable}`}>{children}</body></html>;
}
