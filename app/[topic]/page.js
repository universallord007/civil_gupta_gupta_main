"use client";
import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { topics } from "../../data/questions";
const PER = 5, L = ["A","B","C","D","E"];
export default function Topic() {
  const { topic } = useParams();
  const t = topics.find(x => x.slug === topic);
  const [page, setPage] = useState(0);
  const [ans, setAns] = useState({});
  const [bm, setBm] = useState({});
  if (!t) return <main className="wrap"><Link href="/" className="back">All subjects</Link><h1>Subject not found</h1></main>;
  const qs = t.questions, pages = Math.max(1, Math.ceil(qs.length / PER));
  const done = Object.keys(ans).length, right = qs.filter((q,i)=>ans[i]===q.ans).length;
  const go = i => { setPage(Math.floor(i / PER)); setTimeout(()=>document.getElementById("q"+i)?.scrollIntoView({behavior:"smooth",block:"start"}),60); };
  return (
    <main className="wrap">
      <Link href="/" className="back">All subjects</Link>
      <h1>{t.name}</h1>
      <div className="layout">
        <section>
          {qs.slice(page*PER, page*PER+PER).map((q,k)=>{
            const i = page*PER + k, a = ans[i], shown = a !== undefined;
            return (
              <motion.article key={i} id={"q"+i} className="q" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}}>
                <div className="qhead"><b>Q{i+1}</b>
                  <button className={bm[i]?"star on":"star"} onClick={()=>setBm({...bm,[i]:!bm[i]})} aria-label="Bookmark">★</button></div>
                <p className="qt">{q.q}</p>
                {q.options.map((o,j)=>{
                  let c = "opt"; if (shown) { if (j===q.ans) c+=" ok"; else if (j===a) c+=" bad"; }
                  return <motion.button key={j} whileTap={{scale:.99}} className={c} disabled={shown} onClick={()=>setAns({...ans,[i]:j})}>
                    <span className="lt">{L[j]}</span>{o}{shown&&j===a&&<em>{j===q.ans?"Correct":"Your answer"}</em>}</motion.button>;
                })}
                <AnimatePresence>{shown && (
                  <motion.div className="sol" initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} transition={{duration:.35}}>
                    <div className="solin"><h3>Solution</h3><p>{q.sol}</p></div>
                  </motion.div>)}
                </AnimatePresence>
              </motion.article>);
          })}
          <div className="pager">
            <button disabled={page===0} onClick={()=>setPage(page-1)}>Previous</button>
            <span>Page {page+1} of {pages}</span>
            <button disabled={page>=pages-1} onClick={()=>setPage(page+1)}>Next page</button>
          </div>
        </section>
        <aside className="pal">
          <h3>Question palette</h3>
          <p className="score">{right} correct of {done} answered</p>
          <div className="nums">{qs.map((q,i)=>(
            <button key={i} onClick={()=>go(i)} className={(ans[i]===undefined?"":ans[i]===q.ans?"n ok":"n bad")+(bm[i]?" bk":"")}>{i+1}</button>))}
          </div>
        </aside>
      </div>
    </main>
  );
}
