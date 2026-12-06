import Link from "next/link";
import { PackageCheck } from "lucide-react";
export function Brand({ compact=false }: { compact?: boolean }) { return <Link href="/" style={{display:"flex",alignItems:"center",gap:10,fontWeight:900,fontSize:compact?"1rem":"1.18rem",color:"white"}}><span className="brand-mark"><PackageCheck size={20}/></span><span className="brand-copy">FastShip<span style={{color:"#ff4048"}}>.</span></span></Link> }
