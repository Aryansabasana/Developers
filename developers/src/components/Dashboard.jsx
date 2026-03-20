import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { T } from "../theme";
import { Tag, Rule } from "./Atoms";

export const Dashboard = ({ setPage, setAiData }) => {
  const [uploadState, setUploadState] = useState("idle");
  const [drag, setDrag] = useState(false);
  const [file, setFile] = useState(null);
  const [jd, setJd] = useState("");
  const [demoCandidates, setDemoCandidates] = useState([]);

  useEffect(() => {
    fetch("/api/demo-candidates")
      .then(res => res.json())
      .then(data => setDemoCandidates(data))
      .catch(console.error);
  }, []);

  const handleDemoClick = (candidate) => {
    const blob = new Blob([candidate.resumeText], { type: 'text/plain' });
    const demoFile = new File([blob], `${candidate.title.replace(/\s+/g, '_')}.txt`, { type: 'text/plain' });
    setFile(demoFile);
    setJd(candidate.jobDescription);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDrag(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const triggerUpload = async () => {
    if (!file || !jd.trim()) {
      alert("Please upload a resume and paste a target job description.");
      return;
    }
    
    setUploadState("parsing");
    try {
      await new Promise(r => setTimeout(r, 1200));
      setUploadState("analyzing");
      await new Promise(r => setTimeout(r, 1200));
      setUploadState("generating");

      const formData = new FormData();
      formData.append("resume", file);
      formData.append("job_description", jd);

      const resp = await fetch("/api/analyze", {
        method: "POST",
        body: formData
      });
      if (!resp.ok) throw new Error("API Error");
      const data = await resp.json();
      setAiData(data);
      setUploadState("done");
    } catch (e) {
      console.error(e);
      alert("Error parsing documents.");
      setUploadState("idle");
    }
  };

  const si = (i) => ({ initial:{opacity:0,y:18}, animate:{opacity:1,y:0}, transition:{duration:0.55,delay:i*0.09,ease:[0.16,1,0.3,1]} });

  return (
    <div style={{padding:"32px 32px 60px",fontFamily:"'Plus Jakarta Sans',sans-serif"}}>
      <motion.div {...si(0)} style={{marginBottom:28}}>
        <div style={{fontSize:12,color:T.muted,marginBottom:4}}>Monday, 20 March 2026 · Good morning 👋</div>
        <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:30,fontWeight:800,color:T.ink,margin:0,letterSpacing:"-0.02em"}}>
          Welcome back, <em style={{fontStyle:"italic",color:T.terra}}>Aarav</em>
        </h1>
      </motion.div>

      <motion.div {...si(1)} style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:24}}>
        {[
          {label:"Readiness",value:"52%",sub:"↑ 4% this week",color:T.terra,emoji:"🎯"},
          {label:"Day Streak",value:"14",sub:"Personal best!",color:T.gold,emoji:"🔥"},
          {label:"Modules Done",value:"3 / 8",sub:"37.5% complete",color:T.sage,emoji:"✅"},
          {label:"Avg Score",value:"91%",sub:"Top 8% of cohort",color:T.slate,emoji:"⭐"},
        ].map((s,i)=>(
          <div key={i} style={{background:T.paper,border:`1px solid ${T.border}`,borderRadius:14,padding:"18px 20px",borderTop:`3px solid ${s.color}`}}>
            <div style={{fontSize:20,marginBottom:8}}>{s.emoji}</div>
            <div style={{fontFamily:"'Playfair Display',serif",fontSize:26,fontWeight:800,color:T.ink}}>{s.value}</div>
            <div style={{fontSize:12,color:T.muted,marginTop:2}}>{s.label}</div>
            <div style={{fontSize:11,color:s.color,marginTop:4,fontWeight:600}}>{s.sub}</div>
          </div>
        ))}
      </motion.div>

      <div style={{display:"grid",gridTemplateColumns:"1.1fr 1fr",gap:20,marginBottom:20}}>
        <motion.div {...si(2)} style={{background:T.paper,border:`1px solid ${T.border}`,borderRadius:16,padding:24}}>
          <div style={{fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:700,color:T.ink,marginBottom:4}}>Upload Your Resume</div>
          <div style={{fontSize:13,color:T.muted,marginBottom:20}}>Our AI will extract skills and detect gaps in seconds.</div>
          <AnimatePresence mode="wait">
            {uploadState==="done" ? (
              <motion.div key="done" initial={{opacity:0,scale:0.94}} animate={{opacity:1,scale:1}}
                style={{background:T.sageLight,border:`1px solid ${T.sage}44`,borderRadius:14,padding:28,textAlign:"center"}}>
                <div style={{fontSize:40,marginBottom:10}}>✅</div>
                <div style={{fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:700,color:T.ink}}>Resume Analysed!</div>
                <div style={{fontSize:13,color:T.muted,margin:"6px 0 18px"}}>10 skills extracted · Gap report ready</div>
                <motion.button whileHover={{scale:1.04}} onClick={()=>setPage("skills")}
                  style={{background:T.sage,color:"white",border:"none",padding:"10px 24px",borderRadius:8,fontSize:13,fontWeight:600,cursor:"pointer"}}>
                  View Skill Analysis →
                </motion.button>
              </motion.div>
            ) : ["parsing","analyzing","generating"].includes(uploadState) ? (
              <motion.div key="load" initial={{opacity:0}} animate={{opacity:1}}
                style={{textAlign:"center",padding:"40px 0"}}>
                <motion.div animate={{rotate:360}} transition={{duration:1.2,repeat:Infinity,ease:"linear"}}
                  style={{fontSize:32,display:"inline-block",marginBottom:12}}>⟳</motion.div>
                <div style={{fontSize:14,color:T.muted,fontWeight:600}}>
                  {uploadState==="parsing" ? "Extracting Text from PDF..." :
                   uploadState==="analyzing" ? "Cross-referencing JD Requirements..." :
                   "Generating Adaptive Roadmap..."}
                </div>
              </motion.div>
            ) : (
              <motion.div key="form" initial={{opacity:0}} animate={{opacity:1}}>
                <label style={{display:"block",marginBottom:16}}>
                  <div onDragEnter={()=>setDrag(true)} onDragLeave={()=>setDrag(false)}
                    onDrop={handleDrop} onDragOver={e=>e.preventDefault()}
                    style={{border:`2px dashed ${drag?T.terra:T.border}`,borderRadius:14,padding:"32px 20px",
                      textAlign:"center",cursor:"pointer",background:drag?T.terraLight:T.cream,transition:"all 0.2s"}}>
                    <div style={{fontSize:32,marginBottom:8}}>📄</div>
                    <div style={{fontSize:14,fontWeight:600,color:T.ink,marginBottom:4}}>
                      {file ? file.name : "Drop your resume PDF here"}
                    </div>
                    {!file && <div style={{fontSize:12,color:T.muted,marginBottom:12}}>PDF or TXT formats supported</div>}
                    <span style={{background:file?T.sage:T.terra,color:"white",borderRadius:8,padding:"6px 16px",fontSize:12,fontWeight:600}}>
                      {file ? "Change File" : "Browse File"}
                    </span>
                    <input type="file" accept=".pdf,.txt" onChange={handleFileSelect} style={{display:"none"}}/>
                  </div>
                </label>
                
                <div style={{marginBottom:16}}>
                  <div style={{fontSize:13,fontWeight:600,color:T.ink,marginBottom:6}}>Target Job Description</div>
                  <textarea 
                    value={jd} onChange={e=>setJd(e.target.value)}
                    placeholder="Paste the requirements or job description here..."
                    style={{width:"100%",height:90,background:T.cream,border:`1px solid ${T.border}`,borderRadius:10,padding:12,fontSize:13,color:T.ink,fontFamily:"'Plus Jakarta Sans',sans-serif",resize:"none",outline:"none",boxSizing:"border-box"}}
                  />
                </div>
                
                <motion.button whileHover={{scale:1.02}} onClick={triggerUpload}
                  style={{width:"100%",background:T.ink,color:"white",border:"none",padding:"12px",borderRadius:10,fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:"'Plus Jakarta Sans',sans-serif"}}>
                  Generate Personalized Roadmap ✨
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>

          {uploadState==="idle" && demoCandidates.length > 0 && (
            <div style={{marginTop: 8}}>
              <div style={{display:"flex",alignItems:"center",gap:10,margin:"20px 0 16px"}}>
                <Rule style={{flex:1}}/><span style={{fontSize:11,textTransform:"uppercase",letterSpacing:"0.05em",color:T.muted,fontWeight:700}}>Hackathon Demo Candidates</span><Rule style={{flex:1}}/>
              </div>
              <div style={{display:"flex",flexDirection:"column",gap:8}}>
                {demoCandidates.map((cand, i)=>(
                  <motion.button key={i} whileHover={{x:4,borderColor:T.terra}} onClick={()=>handleDemoClick(cand)}
                    style={{width:"100%",background:T.cream,border:`1px solid ${T.border}`,textAlign:"left",
                      color:T.inkLight,padding:"10px 14px",borderRadius:10,fontSize:13,fontWeight:600,
                      cursor:"pointer",transition:"all 0.15s",fontFamily:"'Plus Jakarta Sans',sans-serif",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                    <span>👤 Load {cand.title}</span>
                    <span style={{fontSize:11,color:T.muted,fontWeight:500,background:T.paper,padding:"2px 8px",borderRadius:6,border:`1px solid ${T.border}`}}>CSV Dataset</span>
                  </motion.button>
                ))}
              </div>
            </div>
          )}

        </motion.div>

        <motion.div {...si(3)} style={{background:T.paper,border:`1px solid ${T.border}`,borderRadius:16,padding:24}}>
          <div style={{fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:700,color:T.ink,marginBottom:16}}>Today's Focus</div>
          {[
            {emoji:"🎬",title:"Advanced SQL: Window Functions",type:"Video",time:"45 min",color:T.slate},
            {emoji:"💻",title:"HackerRank SQL Practice Set",type:"Exercise",time:"30 min",color:T.sage},
            {emoji:"📖",title:"Storytelling with Data — Ch. 3",type:"Reading",time:"20 min",color:T.gold},
          ].map((t,i)=>(
            <motion.div key={i} whileHover={{x:4,background:T.cream}}
              style={{display:"flex",alignItems:"center",gap:12,padding:"12px 14px",borderRadius:12,
                marginBottom:8,border:`1px solid ${T.border}`,background:T.paper,cursor:"pointer",transition:"background 0.15s"}}>
              <span style={{fontSize:20}}>{t.emoji}</span>
              <div style={{flex:1}}>
                <div style={{fontSize:13,fontWeight:600,color:T.ink}}>{t.title}</div>
                <div style={{fontSize:11,color:T.muted}}>{t.type} · {t.time}</div>
              </div>
              <div style={{width:4,height:28,borderRadius:2,background:t.color}}/>
            </motion.div>
          ))}
          <div style={{marginTop:16,padding:"14px",borderRadius:12,background:T.terraLight,border:`1px solid ${T.terra}33`}}>
            <div style={{fontSize:12,color:T.terra,fontWeight:700,marginBottom:3}}>📅 Checkpoint this Friday</div>
            <div style={{fontSize:12,color:T.muted}}>Complete today's tasks to pass Week 4 evaluation.</div>
          </div>
        </motion.div>
      </div>

      <motion.div {...si(4)} style={{background:T.paper,border:`1px solid ${T.border}`,borderRadius:16,padding:24}}>
        <div style={{fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:700,color:T.ink,marginBottom:16}}>Recent Activity</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12}}>
          {[
            {action:"Completed",item:"SQL Basics Module",score:"91%",time:"2 days ago",color:T.sage},
            {action:"Scored",item:"Pandas Assessment",score:"88%",time:"4 days ago",color:T.gold},
            {action:"Started",item:"Advanced SQL Track",score:null,time:"Today",color:T.terra},
          ].map((a,i)=>(
            <div key={i} style={{padding:"16px",borderRadius:12,background:T.cream,border:`1px solid ${T.border}`}}>
              <div style={{fontSize:11,color:T.muted,marginBottom:6,textTransform:"uppercase",letterSpacing:"0.06em"}}>{a.time}</div>
              <div style={{fontSize:13,fontWeight:600,color:T.ink}}>{a.action}</div>
              <div style={{fontSize:13,color:T.inkLight,marginBottom:8}}>{a.item}</div>
              {a.score && <Tag color={T.sage}>{a.score}</Tag>}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};
