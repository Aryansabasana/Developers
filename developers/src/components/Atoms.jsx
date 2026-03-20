import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { T } from "../theme";

export const Tag = ({ children, color=T.terra }) => (
  <span style={{
    display:"inline-flex",alignItems:"center",
    background:color+"18", color, border:`1px solid ${color}44`,
    borderRadius:6, padding:"3px 10px",
    fontSize:11, fontWeight:600,
    letterSpacing:"0.06em", textTransform:"uppercase",
    fontFamily:"'Plus Jakarta Sans',sans-serif",
  }}>{children}</span>
);

export const Rule = ({ style={} }) => (
  <div style={{ height:1, background:T.border, ...style }}/>
);

export const Bar = ({ value, color, height=8, delay=0 }) => (
  <div style={{ background:T.faint, borderRadius:999, height, overflow:"hidden" }}>
    <motion.div
      initial={{width:0}} animate={{width:`${value}%`}}
      transition={{duration:1, delay, ease:[0.16,1,0.3,1]}}
      style={{ height:"100%", background:color, borderRadius:999 }}
    />
  </div>
);

export const Gauge = ({ value, size=80, stroke=7, color=T.terra }) => {
  const r = (size - stroke*2) / 2;
  const circ = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{transform:"rotate(-90deg)"}}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={T.faint} strokeWidth={stroke}/>
      <motion.circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke}
        strokeLinecap="round" strokeDasharray={circ}
        initial={{strokeDashoffset:circ}}
        animate={{strokeDashoffset:circ*(1-value/100)}}
        transition={{duration:1.4,ease:[0.16,1,0.3,1]}}
      />
    </svg>
  );
};

export const CountUp = ({ to, suffix="" }) => {
  const [val,setVal] = useState(0);
  useEffect(()=>{
    let start=null;
    const step=(ts)=>{ if(!start)start=ts; const p=Math.min((ts-start)/1200,1); setVal(Math.floor(p*to)); if(p<1)requestAnimationFrame(step); };
    const id=requestAnimationFrame(step);
    return ()=>cancelAnimationFrame(id);
  },[to]);
  return <>{val}{suffix}</>;
};
