"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { topics } from "../data/questions";

function Count({ to }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let s = null, id;
    const f = t => { s = s || t; const p = Math.min((t - s) / 1300, 1); setN(Math.round(to * p)); if (p < 1) id = requestAnimationFrame(f); };
    id = requestAnimationFrame(f);
    return () => cancelAnimationFrame(id);
  }, [to]);
  return <>{n}</>;
}

const steps = [
  ["Pick a subject", "Choose one of six core civil engineering subjects."],
  ["Answer the question", "Tap an option and see right or wrong straight away."],
  ["Read the solution", "Every question opens a worked, step-by-step solution."],
];

export default function Home() {
  const total = topics.reduce((a, t) => a + t.questions.length, 0);
  const opts = ["60°30′", "120°30′", "300°30′", "239°30′"];
  return (
    <>
      <nav className="nav">
        <span className="brand"><i /> CivilPYQ</span>
        <a href="#subjects">Subjects</a>
      </nav>
      <main className="wrap">
        <section className="hero2">
          <div className="heroL">
            <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
              Solve civil engineering questions the way exams ask them.
            </motion.h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .35, duration: .7 }}>
              Objective questions on six core subjects, with instant answer checks and worked solutions you can follow line by line.
            </motion.p>
            <motion.div className="btns" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .6 }}>
              <a href="#subjects" className="btn">Start practising</a>
              <a href="#how" className="btn ghost">How it works</a>
            </motion.div>
          </div>
          <div className="heroR">
            <svg className="contour2" viewBox="0 0 600 420" fill="none" aria-hidden="true">
              {["M0 330 C120 270 220 350 330 290 S520 230 600 270","M0 290 C120 230 220 310 330 250 S520 190 600 230","M0 250 C120 190 220 270 330 210 S520 150 600 190","M0 210 C120 150 220 230 330 170 S520 110 600 150"].map((d, i) => (
                <motion.path key={i} d={d} stroke="#E85D04" strokeWidth="1.4" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: .5 }} transition={{ duration: 2.4, delay: i * .3, ease: "easeInOut" }} />
              ))}
            </svg>
            <motion.div className="demo" initial={{ opacity: 0, y: 30, rotate: 2 }} animate={{ opacity: 1, y: 0, rotate: -1.5 }} transition={{ delay: .4, duration: .8, type: "spring", damping: 18 }}>
              <b className="dq">Surveying</b>
              <p>The back bearing of a line whose fore bearing is 120°30′ is:</p>
              {opts.map((o, j) => (
                <motion.div key={j} className="dopt" animate={j === 2 ? { backgroundColor: ["#FAFCFD", "#FAFCFD", "#E6F5F0"], borderColor: ["#CBD5DF", "#CBD5DF", "#1F8A70"] } : {}} transition={{ delay: 1.8, duration: .6, times: [0, .01, 1] }}>
                  <span className="lt">{"ABCD"[j]}</span>{o}
                </motion.div>
              ))}
              <motion.div className="dsol" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} transition={{ delay: 2.4, duration: .5 }}>
                Back bearing = fore bearing + 180° = 300°30′.
              </motion.div>
            </motion.div>
          </div>
        </section>

        <section className="stats">
          <div><strong><Count to={topics.length} /></strong><span>Subjects</span></div>
          <div><strong><Count to={total} /></strong><span>Questions</span></div>
          <div><strong><Count to={total} /></strong><span>Worked solutions</span></div>
        </section>

        <section id="how" className="how">
          <h2 className="sec">How it works</h2>
          <div className="steps">
            {steps.map(([t, d], i) => (
              <div key={t} className="step"><span className="sn">{i + 1}</span><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </section>

        <section id="subjects">
          <h2 className="sec">Choose a subject</h2>
          <div className="grid">
            {topics.map(t => (
              <motion.div key={t.slug} whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
                <Link href={`/${t.slug}`} className="card">
                  <h2>{t.name}</h2>
                  <div className="chips">{t.blurb.split(", ").map(c => <span key={c} className="chip">{c}</span>)}</div>
                  <span className="meta">{t.questions.length} questions · Start practising</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
      <footer className="foot">CivilPYQ · Objective practice for civil engineering</footer>
    </>
  );
}