import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { T, FontLoader } from "./theme";
import { Landing } from "./components/Landing";
import { Sidebar, SIDEBAR_W } from "./components/Sidebar";
import { TopBar } from "./components/TopBar";
import { Dashboard } from "./components/Dashboard";
import { SkillAnalysis } from "./components/SkillAnalysis";
import { LearningPath } from "./components/LearningPath";
import { Progress } from "./components/Progress";
import "./App.css";

export default function App() {
  const [view, setView] = useState("landing");
  const [page, setPage] = useState("dashboard");
  const [aiData, setAiData] = useState(null);

  const pageMeta = {
    dashboard:{ title:"Dashboard",        sub:"Monday, 20 March 2026" },
    skills:   { title:"Skill Analysis",   sub:"Target role: Data Analyst" },
    path:     { title:"Learning Roadmap", sub:"AI-personalised · 10 weeks" },
    progress: { title:"Progress Tracker", sub:"Week 4 of 10 · 37% complete" },
  };

  return (
    <>
      <FontLoader/>
      <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif"}}>
        {view==="landing" ? (
          <Landing onEnter={()=>setView("app")}/>
        ) : (
          <div style={{display:"flex",background:T.cream,minHeight:"100vh"}}>
            <Sidebar page={page} setPage={setPage}/>
            <div style={{marginLeft:SIDEBAR_W,flex:1,display:"flex",flexDirection:"column",minHeight:"100vh"}}>
              <TopBar {...pageMeta[page]}/>
              <div style={{flex:1,background:T.cream,overflowY:"auto"}}>
                <AnimatePresence mode="wait">
                  <motion.div key={page}
                    initial={{opacity:0,y:12}} animate={{opacity:1,y:0}}
                    exit={{opacity:0,y:-8}} transition={{duration:0.3,ease:[0.16,1,0.3,1]}}>
                    {page==="dashboard" && <Dashboard setPage={setPage} setAiData={setAiData} />}
                    {page==="skills"    && <SkillAnalysis data={aiData} />}
                    {page==="path"      && <LearningPath data={aiData} />}
                    {page==="progress"  && <Progress data={aiData} />}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
