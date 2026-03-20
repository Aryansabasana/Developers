import { T } from "../theme";

export const TopBar = ({ title, sub }) => (
  <div style={{height:62,display:"flex",alignItems:"center",justifyContent:"space-between",
    padding:"0 32px",borderBottom:`1px solid ${T.border}`,
    background:T.paper,position:"sticky",top:0,zIndex:50,
    fontFamily:"'Plus Jakarta Sans',sans-serif"}}>
    <div>
      <div style={{fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:700,color:T.ink}}>{title}</div>
      {sub && <div style={{fontSize:11,color:T.muted,marginTop:1}}>{sub}</div>}
    </div>
    <div style={{display:"flex",alignItems:"center",gap:14}}>
      <div style={{position:"relative"}}>
        <span style={{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)",fontSize:13,color:T.muted}}>⌕</span>
        <input placeholder="Search anything…" style={{background:T.cream,border:`1px solid ${T.border}`,
          borderRadius:8,padding:"8px 14px 8px 30px",color:T.ink,fontSize:12,
          outline:"none",width:180,fontFamily:"'Plus Jakarta Sans',sans-serif"}}/>
      </div>
      <div style={{position:"relative",cursor:"pointer"}}>
        <span style={{fontSize:18}}>🔔</span>
        <div style={{position:"absolute",top:-2,right:-2,width:8,height:8,borderRadius:"50%",background:T.terra}}/>
      </div>
      <div style={{width:32,height:32,borderRadius:"50%",background:T.terra,
        display:"flex",alignItems:"center",justifyContent:"center",
        fontFamily:"'Playfair Display',serif",fontWeight:700,fontSize:13,color:"white",cursor:"pointer"}}>A</div>
    </div>
  </div>
);
