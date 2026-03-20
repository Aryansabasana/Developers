import { motion } from "framer-motion";
import { T, modules } from "../theme";
import { Tag } from "./Atoms";

export const Progress = ({ data }) => {
  const activeModules = data?.modules || modules;
  const weekScores = [72,58,84,91,65,78,95];
  const days = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
  const maxScore = Math.max(...weekScores);
  return (
    <div style={{padding:"32px 32px 60px",fontFamily:"'Plus Jakarta Sans',sans-serif"}}>
      <motion.div initial={{opacity:0,y:18}} animate={{opacity:1,y:0}}>
        <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:28,fontWeight:800,color:T.ink,marginBottom:4}}>Progress Tracker</h1>
        <p style={{fontSize:13,color:T.muted,marginBottom:24}}>Your weekly learning activity and module completion</p>

        <div style={{display:"grid",gridTemplateColumns:"1.4fr 1fr",gap:20,marginBottom:20}}>
          <div style={{background:T.paper,border:`1px solid ${T.border}`,borderRadius:16,padding:24}}>
            <div style={{fontFamily:"'Playfair Display',serif",fontSize:17,fontWeight:700,color:T.ink,marginBottom:4}}>This Week's Activity</div>
            <div style={{fontSize:12,color:T.muted,marginBottom:20}}>Daily learning score out of 100</div>
            <div style={{display:"flex",alignItems:"flex-end",gap:10,height:160}}>
              {weekScores.map((v,i)=>{
                const h = (v/maxScore)*130;
                const isToday = i===6;
                return (
                  <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:6}}>
                    <div style={{fontSize:11,color:isToday?T.terra:T.muted,fontWeight:isToday?700:400}}>{v}</div>
                    <motion.div initial={{height:0}} animate={{height:h}}
                      transition={{delay:i*0.06,duration:0.7,ease:[0.16,1,0.3,1]}}
                      style={{width:"100%",borderRadius:"6px 6px 0 0",
                        background:isToday?T.terra:T.faint,
                        boxShadow:isToday?`0 4px 14px ${T.terra}44`:"none"}}/>
                    <div style={{fontSize:11,color:isToday?T.terra:T.muted,fontWeight:isToday?700:400}}>{days[i]}</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{background:T.paper,border:`1px solid ${T.border}`,borderRadius:16,padding:24}}>
            <div style={{fontFamily:"'Playfair Display',serif",fontSize:17,fontWeight:700,color:T.ink,marginBottom:16}}>Weekly Checkpoints</div>
            {[
              {week:"Week 1",label:"Python Fundamentals",done:true,score:"94%"},
              {week:"Week 2",label:"Pandas & NumPy",done:true,score:"88%"},
              {week:"Week 3",label:"SQL Basics",done:true,score:"91%"},
              {week:"Week 4",label:"Advanced SQL",done:false,active:true},
              {week:"Week 5",label:"Visualisation",done:false,active:false},
            ].map((cp,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}>
                <div style={{width:32,height:32,borderRadius:"50%",flexShrink:0,
                  background:cp.done?T.sageLight:cp.active?T.terraLight:T.cream,
                  border:`2px solid ${cp.done?T.sage:cp.active?T.terra:T.border}`,
                  display:"flex",alignItems:"center",justifyContent:"center",fontSize:13}}>
                  {cp.done?"✓":cp.active?"▶":"○"}
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:13,fontWeight:600,color:cp.done||cp.active?T.ink:T.muted}}>{cp.label}</div>
                  <div style={{fontSize:11,color:T.muted}}>{cp.week}</div>
                </div>
                {cp.done && <Tag color={T.sage}>{cp.score}</Tag>}
                {cp.active && <Tag color={T.terra}>Active</Tag>}
              </div>
            ))}
          </div>
        </div>

        <div style={{background:T.paper,border:`1px solid ${T.border}`,borderRadius:16,padding:24}}>
          <div style={{fontFamily:"'Playfair Display',serif",fontSize:17,fontWeight:700,color:T.ink,marginBottom:16}}>Module Completion</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:10}}>
            {activeModules.map((mod,i)=>(
              <motion.div key={mod.name} initial={{opacity:0,x:-10}} animate={{opacity:1,x:0}} transition={{delay:i*0.06}}
                style={{display:"flex",alignItems:"center",gap:12,padding:"14px 16px",borderRadius:12,
                  background:mod.active?T.terraLight:mod.done?T.sageLight:T.cream,
                  border:`1px solid ${mod.active?T.terra+"55":mod.done?T.sage+"55":T.border}`}}>
                <div style={{width:36,height:36,borderRadius:"50%",flexShrink:0,
                  background:mod.done?"white":mod.active?"white":T.faint,
                  border:`2px solid ${mod.done?T.sage:mod.active?T.terra:T.border}`,
                  display:"flex",alignItems:"center",justifyContent:"center",fontSize:15}}>
                  {mod.done?"✅":mod.active?"▶":"○"}
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:13,fontWeight:600,color:T.ink}}>{mod.name}</div>
                  {mod.done && <div style={{fontSize:11,color:T.sage,fontWeight:600}}>Score: {mod.score}%</div>}
                  {mod.active && <div style={{fontSize:11,color:T.terra,fontWeight:600}}>In progress</div>}
                  {!mod.done && !mod.active && <div style={{fontSize:11,color:T.muted}}>Locked</div>}
                </div>
                {mod.done && (
                  <div style={{fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:800,color:T.sage}}>{mod.score}%</div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};
