import { motion } from "framer-motion";
import { T } from "../theme";
import { Gauge, Tag, Bar, Rule, CountUp } from "./Atoms";

export const Landing = ({ onEnter }) => {
  const s = (i, extra={}) => ({
    initial:{opacity:0,y:24},
    animate:{opacity:1,y:0},
    transition:{duration:0.7,delay:i*0.11,ease:[0.16,1,0.3,1],...extra}
  });

  return (
    <div style={{ background:T.cream, fontFamily:"'Plus Jakarta Sans',sans-serif", minHeight:"100vh", overflowX:"hidden" }}>

      {/* NAV */}
      <nav style={{
        position:"fixed", top:0, left:0, right:0, zIndex:100,
        display:"flex", alignItems:"center", justifyContent:"space-between",
        padding:"0 5%", height:60,
        background:"rgba(247,243,238,0.88)", backdropFilter:"blur(16px)",
        borderBottom:`1px solid ${T.border}`,
      }}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <rect width="28" height="28" rx="8" fill={T.terra}/>
            <path d="M8 20 L14 8 L20 20" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M10.5 16 H17.5" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <span style={{fontFamily:"'Playfair Display',serif",fontWeight:700,fontSize:17,color:T.ink}}>SkillForge</span>
        </div>
        <div style={{display:"flex",gap:28}}>
          {["Product","How it Works","Pricing","Blog"].map(n=>(
            <span key={n} style={{fontSize:13,fontWeight:500,color:T.muted,cursor:"pointer",transition:"color 0.15s"}}
              onMouseEnter={e=>e.target.style.color=T.ink} onMouseLeave={e=>e.target.style.color=T.muted}>{n}</span>
          ))}
        </div>
        <div style={{display:"flex",gap:10,alignItems:"center"}}>
          <button onClick={onEnter} style={{background:"transparent",border:"none",color:T.inkLight,fontSize:13,fontWeight:600,cursor:"pointer",padding:"8px 14px"}}>Sign in</button>
          <motion.button whileHover={{scale:1.03,background:T.terra}} whileTap={{scale:0.97}} onClick={onEnter}
            style={{background:T.ink,color:T.cream,border:"none",padding:"9px 22px",borderRadius:8,fontSize:13,fontWeight:600,cursor:"pointer",transition:"background 0.2s"}}>
            Get Started
          </motion.button>
        </div>
      </nav>

      {/* HERO */}
      <section style={{
        minHeight:"100vh", padding:"120px 5% 80px",
        display:"grid", gridTemplateColumns:"1fr 1fr",
        alignItems:"center", gap:64,
        maxWidth:1280, margin:"0 auto", position:"relative", zIndex:1,
      }}>
        <div>
          <motion.div {...s(0)}>
            <div style={{display:"inline-flex",alignItems:"center",gap:8,
              background:T.terraLight, border:`1px solid ${T.terra}44`,
              borderRadius:999, padding:"5px 14px 5px 6px", marginBottom:28}}>
              <span style={{background:T.terra,color:"white",borderRadius:999,fontSize:10,fontWeight:700,padding:"2px 8px",letterSpacing:"0.05em"}}>NEW</span>
              <span style={{fontSize:12,color:T.terra,fontWeight:600}}>AI-Powered Skill Intelligence is here</span>
            </div>
          </motion.div>

          <motion.h1 {...s(1)} style={{
            fontFamily:"'Playfair Display',serif",
            fontSize:"clamp(40px,4.5vw,66px)",
            fontWeight:900, lineHeight:1.08,
            color:T.ink, margin:"0 0 24px",
            letterSpacing:"-0.02em",
          }}>
            Turn raw talent into<br/>
            <em style={{fontStyle:"italic",color:T.terra}}>job-ready</em><br/>
            professionals.
          </motion.h1>

          <motion.p {...s(2)} style={{
            fontSize:17, color:T.muted, lineHeight:1.75,
            maxWidth:460, margin:"0 0 40px", fontWeight:400,
          }}>
            SkillForge AI reads your resume, maps your gaps against real job requirements, and builds a personalised week-by-week roadmap — so your team is ready before day one matters.
          </motion.p>

          <motion.div {...s(3)} style={{display:"flex",gap:12,flexWrap:"wrap"}}>
            <motion.button whileHover={{backgroundColor:T.terra,scale:1.02}} whileTap={{scale:0.97}} onClick={onEnter}
              style={{background:T.ink,color:T.cream,border:"none",padding:"15px 32px",
                borderRadius:10,fontSize:15,fontWeight:600,cursor:"pointer",transition:"background 0.2s",
                display:"flex",alignItems:"center",gap:8}}>
              Start for free &nbsp;→
            </motion.button>
            <button onClick={onEnter} style={{background:"transparent",border:`1.5px solid ${T.border}`,
              color:T.inkLight,padding:"15px 28px",borderRadius:10,fontSize:15,fontWeight:500,cursor:"pointer"}}>
              ▶ Watch 2-min demo
            </button>
          </motion.div>

          <motion.div {...s(4)} style={{display:"flex",alignItems:"center",gap:16,marginTop:36}}>
            <div style={{display:"flex"}}>
              {[T.terra,T.sage,T.slate,T.gold].map((c,i)=>(
                <div key={i} style={{width:30,height:30,borderRadius:"50%",background:c,
                  border:`2px solid ${T.cream}`,marginLeft:i>0?-8:0,
                  display:"flex",alignItems:"center",justifyContent:"center",
                  fontSize:11,fontWeight:700,color:"white"}}>
                  {["A","M","R","S"][i]}
                </div>
              ))}
            </div>
            <div>
              <div style={{fontSize:13,fontWeight:600,color:T.ink}}>Trusted by 12,000+ professionals</div>
              <div style={{fontSize:12,color:T.muted}}>★★★★★ 4.9 average rating</div>
            </div>
          </motion.div>
        </div>

        {/* Hero Preview Card */}
        <motion.div initial={{opacity:0,x:40}} animate={{opacity:1,x:0}} transition={{duration:0.9,delay:0.3,ease:[0.16,1,0.3,1]}}>
          <div style={{background:T.paper,border:`1px solid ${T.border}`,borderRadius:20,padding:28,
            boxShadow:"0 24px 80px rgba(26,21,18,0.1), 0 4px 16px rgba(26,21,18,0.06)",position:"relative"}}>
            <motion.div animate={{y:[0,-6,0]}} transition={{duration:3,repeat:Infinity,ease:"easeInOut"}}
              style={{position:"absolute",top:-16,right:28,background:T.ink,color:T.cream,
                borderRadius:10,padding:"8px 14px",fontSize:12,fontWeight:600,
                boxShadow:"0 8px 24px rgba(26,21,18,0.2)"}}>
              🎯 Data Analyst · Ready in 10 weeks
            </motion.div>
            <div style={{fontSize:11,color:T.muted,marginBottom:4,fontWeight:500,letterSpacing:"0.06em",textTransform:"uppercase"}}>Aarav Shah · Skill Snapshot</div>
            <div style={{fontFamily:"'Playfair Display',serif",fontSize:20,fontWeight:700,color:T.ink,marginBottom:20}}>Your Learning Dashboard</div>
            <div style={{display:"flex",alignItems:"center",gap:20,marginBottom:20,padding:"16px",background:T.cream,borderRadius:14}}>
              <div style={{position:"relative",flexShrink:0}}>
                <Gauge value={52} size={80} color={T.terra}/>
                <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",
                  fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:700,color:T.ink}}>52%</div>
              </div>
              <div>
                <div style={{fontSize:14,fontWeight:700,color:T.ink,marginBottom:2}}>Job Readiness Score</div>
                <div style={{fontSize:12,color:T.muted,marginBottom:10}}>Est. 6 weeks to role-ready</div>
                <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                  <Tag color={T.sage}>3 Strong</Tag>
                  <Tag color={T.gold}>4 Weak</Tag>
                  <Tag color={T.rose}>3 Missing</Tag>
                </div>
              </div>
            </div>
            {[{name:"Python",v:82,c:T.sage},{name:"SQL",v:68,c:T.gold},{name:"Machine Learning",v:28,c:T.rose}].map((s,i)=>(
              <div key={s.name} style={{marginBottom:12}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
                  <span style={{fontSize:13,fontWeight:500,color:T.inkLight}}>{s.name}</span>
                  <span style={{fontSize:13,fontWeight:700,color:s.c}}>{s.v}%</span>
                </div>
                <Bar value={s.v} color={s.c} delay={i*0.15+0.5}/>
              </div>
            ))}
            <Rule style={{margin:"16px 0"}}/>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div style={{fontSize:12,color:T.muted}}>Next: Advanced SQL · Week 4</div>
              <div style={{background:T.terra,color:"white",fontSize:11,fontWeight:700,borderRadius:6,padding:"4px 10px",cursor:"pointer"}}>Continue →</div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* MARQUEE */}
      <div style={{borderTop:`1px solid ${T.border}`,borderBottom:`1px solid ${T.border}`,
        background:T.ink,padding:"14px 0",overflow:"hidden",position:"relative",zIndex:1}}>
        <motion.div animate={{x:["0%","-50%"]}} transition={{duration:22,repeat:Infinity,ease:"linear"}}
          style={{display:"flex",gap:48,whiteSpace:"nowrap",width:"200%"}}>
          {[...Array(2)].map((_,ri)=>(
            <div key={ri} style={{display:"flex",gap:48}}>
              {["Resume Analysis","Skill Gap Detection","Personalised Roadmaps","AI-Powered Coaching","Progress Tracking","Job Readiness Score","Curated Resources","Weekly Checkpoints"].map(t=>(
                <span key={t} style={{fontSize:13,fontWeight:600,color:T.cream,opacity:0.6,letterSpacing:"0.04em"}}>{t} ·</span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      {/* HOW IT WORKS */}
      <section style={{padding:"100px 5%",maxWidth:1200,margin:"0 auto",position:"relative",zIndex:1}}>
        <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
          <Tag color={T.terra}>How it works</Tag>
          <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(32px,4vw,52px)",
            fontWeight:800,color:T.ink,marginTop:16,marginBottom:64,maxWidth:600,letterSpacing:"-0.02em",lineHeight:1.1}}>
            Three steps to<br/><em style={{fontStyle:"italic",color:T.terra}}>career clarity.</em>
          </h2>
        </motion.div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:0}}>
          {[
            {n:"01",title:"Upload your resume",desc:"Drop your CV and our AI extracts every skill, tool, and experience — even the ones you forgot to mention.",color:T.terra,emoji:"📄"},
            {n:"02",title:"See your gap map",desc:"Visualise exactly where you stand against real job descriptions. No guesswork, no generic advice.",color:T.sage,emoji:"🗺️"},
            {n:"03",title:"Follow your path",desc:"Get a personalised week-by-week roadmap with the best resources, projects, and checkpoints.",color:T.slate,emoji:"🚀"},
          ].map((step,i)=>(
            <motion.div key={step.n} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}}
              viewport={{once:true}} transition={{delay:i*0.1}}
              style={{
                padding:36,
                borderRadius: i===0?"16px 0 0 16px": i===2?"0 16px 16px 0":"0",
                border:`1px solid ${T.border}`,
                borderLeft: i>0?"none":"",
                background:T.paper, position:"relative", overflow:"hidden",
              }}>
              <div style={{position:"absolute",top:20,right:24,fontFamily:"'Playfair Display',serif",
                fontSize:60,fontWeight:900,color:step.color,opacity:0.06,lineHeight:1}}>{step.n}</div>
              <div style={{width:44,height:44,borderRadius:12,background:step.color+"18",
                display:"flex",alignItems:"center",justifyContent:"center",marginBottom:20,fontSize:22}}>
                {step.emoji}
              </div>
              <div style={{fontFamily:"'Playfair Display',serif",fontSize:19,fontWeight:700,color:T.ink,marginBottom:10}}>{step.title}</div>
              <div style={{fontSize:14,color:T.muted,lineHeight:1.7}}>{step.desc}</div>
              <div style={{marginTop:20,height:3,width:40,background:step.color,borderRadius:99}}/>
            </motion.div>
          ))}
        </div>
      </section>

      {/* STATS */}
      <section style={{background:T.ink,padding:"80px 5%"}}>
        <div style={{maxWidth:1000,margin:"0 auto",display:"grid",gridTemplateColumns:"repeat(4,1fr)"}}>
          {[
            {n:12000,s:"+",label:"Learners trained",sub:"across 40+ countries"},
            {n:94,s:"%",label:"Job placement rate",sub:"within 3 months"},
            {n:3,s:"×",label:"Faster mastery",sub:"vs. self-directed learning"},
            {n:500,s:"+",label:"Curated resources",sub:"vetted by domain experts"},
          ].map((stat,i)=>(
            <motion.div key={i} initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}}
              viewport={{once:true}} transition={{delay:i*0.1}}
              style={{padding:"40px 32px",borderRight:i<3?`1px solid rgba(255,255,255,0.08)`:"none"}}>
              <div style={{fontFamily:"'Playfair Display',serif",fontSize:48,fontWeight:900,color:T.cream,lineHeight:1}}>
                <CountUp to={stat.n}/>{stat.s}
              </div>
              <div style={{fontSize:14,fontWeight:600,color:T.cream,opacity:0.8,marginTop:8}}>{stat.label}</div>
              <div style={{fontSize:12,color:T.cream,opacity:0.4,marginTop:4}}>{stat.sub}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{padding:"120px 5%",textAlign:"center",position:"relative",zIndex:1}}>
        <Tag color={T.terra}>Limited beta access</Tag>
        <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(34px,5vw,60px)",fontWeight:900,
          color:T.ink,margin:"20px auto",maxWidth:700,letterSpacing:"-0.02em",lineHeight:1.08}}>
          Ready to forge your<br/><em style={{fontStyle:"italic",color:T.terra}}>best career move?</em>
        </h2>
        <p style={{fontSize:16,color:T.muted,marginBottom:40}}>No credit card. No fluff. Just clarity.</p>
        <motion.button whileHover={{scale:1.04,background:T.terra}} whileTap={{scale:0.97}} onClick={onEnter}
          style={{background:T.ink,color:T.cream,border:"none",padding:"18px 44px",borderRadius:12,
            fontSize:16,fontWeight:700,cursor:"pointer",transition:"background 0.2s"}}>
          Start your journey →
        </motion.button>
      </section>
    </div>
  );
};
