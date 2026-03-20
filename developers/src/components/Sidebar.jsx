import { motion } from "framer-motion";
import { T } from "../theme";

export const SIDEBAR_W = 220;

export const Sidebar = ({ page, setPage }) => {
  const navItems = [
    { id:"dashboard", emoji:"⌂", label:"Dashboard"      },
    { id:"skills",    emoji:"◎", label:"Skill Analysis" },
    { id:"path",      emoji:"⟿", label:"Learning Path"  },
    { id:"progress",  emoji:"⬡", label:"Progress"       },
  ];
  return (
    <div style={{width:SIDEBAR_W,minHeight:"100vh",background:T.ink,
      display:"flex",flexDirection:"column",position:"fixed",top:0,left:0,
      fontFamily:"'Plus Jakarta Sans',sans-serif"}}>
      <div style={{padding:"24px 20px 20px",borderBottom:`1px solid rgba(255,255,255,0.07)`}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <rect width="28" height="28" rx="8" fill={T.terra}/>
            <path d="M8 20 L14 8 L20 20" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M10.5 16 H17.5" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <span style={{fontFamily:"'Playfair Display',serif",fontWeight:700,fontSize:16,color:T.cream}}>SkillForge</span>
        </div>
      </div>
      <div style={{padding:"14px 20px",borderBottom:`1px solid rgba(255,255,255,0.07)`}}>
        <div style={{fontSize:10,color:"rgba(255,255,255,0.3)",letterSpacing:"0.08em",marginBottom:6,textTransform:"uppercase"}}>Current Track</div>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <div style={{width:8,height:8,borderRadius:"50%",background:T.terra}}/>
          <span style={{fontSize:13,fontWeight:600,color:T.cream}}>Data Analyst</span>
        </div>
      </div>
      <nav style={{flex:1,padding:"16px 12px",display:"flex",flexDirection:"column",gap:2}}>
        {navItems.map(item=>{
          const active = page===item.id;
          return (
            <motion.button key={item.id} whileHover={{x:3}} onClick={()=>setPage(item.id)}
              style={{
                display:"flex",alignItems:"center",gap:12,
                padding:"10px 12px",borderRadius:10,border:"none",
                background:active?"rgba(255,255,255,0.09)":"transparent",
                color:active?T.cream:"rgba(255,255,255,0.38)",
                fontFamily:"'Plus Jakarta Sans',sans-serif",
                fontSize:13,fontWeight:active?600:400,cursor:"pointer",textAlign:"left",
                transition:"color 0.15s",
                borderLeft:active?`2px solid ${T.terra}`:"2px solid transparent",
              }}>
              <span style={{fontSize:15}}>{item.emoji}</span>{item.label}
            </motion.button>
          );
        })}
      </nav>
      <div style={{padding:"16px 20px",borderTop:`1px solid rgba(255,255,255,0.07)`}}>
        <div style={{fontSize:10,color:"rgba(255,255,255,0.3)",letterSpacing:"0.08em",marginBottom:8,textTransform:"uppercase"}}>Week 4 of 10</div>
        <div style={{background:"rgba(255,255,255,0.08)",borderRadius:999,height:4,overflow:"hidden"}}>
          <motion.div initial={{width:0}} animate={{width:"40%"}}
            transition={{duration:1.2,delay:0.5,ease:[0.16,1,0.3,1]}}
            style={{height:"100%",background:T.terra,borderRadius:999}}/>
        </div>
        <div style={{fontSize:11,color:"rgba(255,255,255,0.3)",marginTop:6}}>40% through roadmap</div>
      </div>
      <div style={{padding:"16px 20px",borderTop:`1px solid rgba(255,255,255,0.07)`,display:"flex",alignItems:"center",gap:10}}>
        <div style={{width:32,height:32,borderRadius:"50%",background:T.terra,
          display:"flex",alignItems:"center",justifyContent:"center",
          fontFamily:"'Playfair Display',serif",fontWeight:700,fontSize:14,color:"white"}}>A</div>
        <div>
          <div style={{fontSize:12,fontWeight:600,color:T.cream}}>Aarav Shah</div>
          <div style={{fontSize:10,color:"rgba(255,255,255,0.35)"}}>aarav@email.com</div>
        </div>
      </div>
    </div>
  );
};
