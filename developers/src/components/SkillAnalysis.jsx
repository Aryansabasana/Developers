import { useState } from "react";
import { motion } from "framer-motion";
import { T, skills } from "../theme";
import { Tag, Bar } from "./Atoms";

export const SkillAnalysis = ({ data }) => {
  const [filter, setFilter] = useState("All");
  const activeSkills = data?.skills || skills;
  const cats = ["All","Technical","Soft","Tools"];
  const shown = filter==="All" ? activeSkills : activeSkills.filter(s=>s.cat===filter);
  const tierLabel = l => l>=70?"Strong":l>=45?"Needs Work":"Gap";
  const tierColor = l => l>=70?T.sage:l>=45?T.gold:T.rose;

  return (
    <div style={{padding:"32px 32px 60px",fontFamily:"'Plus Jakarta Sans',sans-serif"}}>
      <motion.div initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:0.55}}>
        <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:28,fontWeight:800,color:T.ink,marginBottom:4}}>Skill Analysis</h1>
        <p style={{fontSize:13,color:T.muted,marginBottom:24}}>AI-extracted from your resume · Benchmarked against Data Analyst roles</p>

        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginBottom:28}}>
          {[
            {label:"Strong Skills",count:activeSkills.filter(s=>s.level>=70).length,color:T.sage,emoji:"✅",bg:T.sageLight},
            {label:"Needs Work",count:activeSkills.filter(s=>s.level>=45&&s.level<70).length,color:T.gold,emoji:"⚠️",bg:T.goldLight},
            {label:"Skill Gaps",count:activeSkills.filter(s=>s.level<45).length,color:T.rose,emoji:"❌",bg:T.roseLight},
          ].map(g=>(
            <div key={g.label} style={{background:g.bg,border:`1px solid ${g.color}44`,borderRadius:14,padding:"20px 22px",display:"flex",alignItems:"center",gap:16}}>
              <span style={{fontSize:28}}>{g.emoji}</span>
              <div>
                <div style={{fontFamily:"'Playfair Display',serif",fontSize:32,fontWeight:800,color:g.color,lineHeight:1}}>{g.count}</div>
                <div style={{fontSize:12,color:T.muted,marginTop:2}}>{g.label}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{display:"flex",gap:8,marginBottom:20}}>
          {cats.map(c=>(
            <motion.button key={c} whileTap={{scale:0.96}} onClick={()=>setFilter(c)}
              style={{padding:"7px 18px",borderRadius:999,
                border:filter===c?`1.5px solid ${T.terra}`:`1.5px solid ${T.border}`,
                background:filter===c?T.terra+"14":"transparent",
                color:filter===c?T.terra:T.muted,
                fontFamily:"'Plus Jakarta Sans',sans-serif",
                fontSize:13,fontWeight:600,cursor:"pointer",transition:"all 0.18s"}}>
              {c}
            </motion.button>
          ))}
        </div>

        <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:12,marginBottom:24}}>
          {shown.map((sk,i)=>{
            const col = tierColor(sk.level);
            return (
              <motion.div key={sk.name} initial={{opacity:0,y:14}} animate={{opacity:1,y:0}}
                transition={{delay:i*0.04}} whileHover={{y:-2,boxShadow:"0 4px 20px rgba(26,21,18,0.08)"}}
                style={{background:T.paper,border:`1px solid ${T.border}`,borderRadius:14,padding:"18px 20px",
                  borderLeft:`4px solid ${col}`,boxShadow:"0 1px 4px rgba(26,21,18,0.04)",transition:"box-shadow 0.2s,transform 0.2s"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
                  <div>
                    <div style={{fontSize:14,fontWeight:700,color:T.ink}}>{sk.name}</div>
                    <div style={{fontSize:11,color:T.muted,marginTop:2}}>{sk.cat}</div>
                  </div>
                  <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:4}}>
                    <Tag color={col}>{tierLabel(sk.level)}</Tag>
                    <span style={{fontSize:14,fontWeight:800,color:col,fontFamily:"'Playfair Display',serif"}}>{sk.level}%</span>
                  </div>
                </div>
                <Bar value={sk.level} color={col} delay={i*0.05}/>
              </motion.div>
            );
          })}
        </div>

        <div style={{background:T.ink,borderRadius:16,padding:24}}>
          <div style={{fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:700,color:T.cream,marginBottom:16}}>
            🤖 AI Recommendations
          </div>
          {[
            {skill:"Machine Learning",note:"Critical gap for senior DA roles — prioritise this above all else.",urgency:"High"},
            {skill:"Tableau",note:"Required by 78% of DA job descriptions you match. Allocate 2 weeks.",urgency:"High"},
            {skill:"Statistics",note:"Foundation for ML and A/B testing. Build alongside visualisation.",urgency:"Medium"},
            {skill:"Data Visualisation",note:"Good trajectory — 3 more focused sessions will get you to proficiency.",urgency:"Low"},
          ].map((r,i)=>(
            <motion.div key={r.skill} initial={{opacity:0,x:-12}} animate={{opacity:1,x:0}} transition={{delay:i*0.08}}
              style={{display:"flex",alignItems:"center",gap:14,padding:"12px 16px",borderRadius:10,marginBottom:8,
                background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.08)"}}>
              <Tag color={r.urgency==="High"?T.rose:r.urgency==="Medium"?T.gold:T.sage}>{r.urgency}</Tag>
              <div style={{flex:1}}>
                <span style={{fontSize:13,fontWeight:700,color:T.cream,marginRight:8}}>{r.skill}:</span>
                <span style={{fontSize:13,color:"rgba(255,255,255,0.5)"}}>{r.note}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};
