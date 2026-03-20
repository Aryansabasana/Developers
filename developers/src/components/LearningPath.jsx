import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { T, roadmap } from "../theme";
import { Bar, Tag } from "./Atoms";

export const LearningPath = ({ data }) => {
  const [open, setOpen] = useState(null);
  const activeRoadmap = data?.roadmap || roadmap;
  return (
    <div style={{padding:"32px 32px 60px",fontFamily:"'Plus Jakarta Sans',sans-serif"}}>
      <motion.div initial={{opacity:0,y:18}} animate={{opacity:1,y:0}}>
        <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:28,fontWeight:800,color:T.ink,marginBottom:4}}>Learning Roadmap</h1>
        <p style={{fontSize:13,color:T.muted,marginBottom:20}}>AI-personalised 10-week path to Data Analyst readiness</p>

        <div style={{background:T.paper,border:`1px solid ${T.border}`,borderRadius:14,padding:"18px 20px",marginBottom:28}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
            <span style={{fontSize:13,fontWeight:600,color:T.ink}}>Overall Progress</span>
            <span style={{fontFamily:"'Playfair Display',serif",fontSize:16,fontWeight:700,color:T.terra}}>37% complete</span>
          </div>
          <Bar value={37} color={T.terra} height={10}/>
          <div style={{display:"flex",justifyContent:"space-between",marginTop:8,fontSize:11,color:T.muted}}>
            <span>Week 4 of 10</span><span>Estimated 6 weeks remaining</span>
          </div>
        </div>

        <div style={{display:"flex",flexDirection:"column",gap:0,position:"relative"}}>
          <div style={{position:"absolute",left:22,top:24,bottom:24,width:2,
            background:`linear-gradient(180deg,${T.sage},${T.gold},${T.terra},${T.slate},${T.rose})`,
            opacity:0.2,borderRadius:2}}/>

          {activeRoadmap.map((stage,i)=>{
            const isOpen = open===stage.stage;
            const done = stage.pct===100;
            const active = !done && stage.pct>0;
            return (
              <motion.div key={stage.stage} initial={{opacity:0,x:-16}} animate={{opacity:1,x:0}}
                transition={{delay:i*0.09}} style={{display:"flex",gap:20,marginBottom:12}}>
                <div style={{width:46,flexShrink:0,display:"flex",flexDirection:"column",alignItems:"center",paddingTop:4}}>
                  <motion.div whileHover={{scale:1.15}}
                    style={{width:46,height:46,borderRadius:"50%",
                      background:done?T.sageLight:active?stage.color+"18":T.cream,
                      border:`2px solid ${done?T.sage:active?stage.color:T.border}`,
                      display:"flex",alignItems:"center",justifyContent:"center",
                      fontFamily:"'Playfair Display',serif",fontWeight:700,fontSize:14,
                      color:done?T.sage:active?stage.color:T.muted,
                      zIndex:1,boxShadow:active?`0 0 0 4px ${stage.color}18`:"none"}}>
                    {done?"✓":stage.stage}
                  </motion.div>
                </div>
                <div style={{flex:1}}>
                  <motion.div whileHover={{boxShadow:"0 4px 20px rgba(26,21,18,0.08)"}}
                    onClick={()=>setOpen(isOpen?null:stage.stage)}
                    style={{background:T.paper,border:`1px solid ${T.border}`,borderRadius:14,
                      cursor:"pointer",overflow:"hidden",borderTop:`3px solid ${stage.color}`,transition:"box-shadow 0.2s"}}>
                    <div style={{padding:"16px 20px"}}>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                        <div>
                          <div style={{fontSize:11,color:stage.color,fontWeight:700,letterSpacing:"0.05em",textTransform:"uppercase",marginBottom:3}}>{stage.week}</div>
                          <div style={{fontFamily:"'Playfair Display',serif",fontSize:17,fontWeight:700,color:T.ink}}>{stage.title}</div>
                        </div>
                        <div style={{display:"flex",alignItems:"center",gap:12}}>
                          <div style={{textAlign:"right"}}>
                            <div style={{fontFamily:"'Playfair Display',serif",fontSize:20,fontWeight:800,color:stage.color}}>{stage.pct}%</div>
                            <div style={{fontSize:10,color:T.muted}}>done</div>
                          </div>
                          <motion.div animate={{rotate:isOpen?180:0}} transition={{duration:0.22}}>
                            <span style={{fontSize:16,color:T.muted}}>⌄</span>
                          </motion.div>
                        </div>
                      </div>
                      <div style={{marginTop:12}}><Bar value={stage.pct} color={stage.color} height={5}/></div>
                      <div style={{display:"flex",gap:6,marginTop:10,flexWrap:"wrap"}}>
                        {stage.skills.map(s=><Tag key={s} color={stage.color}>{s}</Tag>)}
                      </div>
                    </div>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}}
                          exit={{height:0,opacity:0}} transition={{duration:0.28}}
                          style={{overflow:"hidden",borderTop:`1px solid ${T.border}`}}>
                          <div style={{padding:"20px",background:T.cream,display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",gap:20}}>
                            {[
                              {head:"Topics",items:stage.topics,emoji:"📋"},
                              {head:"Resource",items:[stage.resource],emoji:"📚"},
                              {head:"Skills",items:stage.skills,emoji:"🧠"},
                              {head:"Project",items:[stage.project],emoji:"🛠"},
                            ].map(col=>(
                              <div key={col.head}>
                                <div style={{fontSize:11,color:T.muted,fontWeight:700,letterSpacing:"0.06em",textTransform:"uppercase",marginBottom:8}}>
                                  {col.emoji} {col.head}
                                </div>
                                {col.items.map((it,idx)=>(
                                  <div key={idx} style={{fontSize:12,color:T.inkLight,marginBottom:5,lineHeight:1.5}}>· {it}</div>
                                ))}
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};
