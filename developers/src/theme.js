import { useEffect } from 'react';

export const T = {
  cream:    "#F7F3EE",
  paper:    "#FFFCF8",
  ink:      "#1A1512",
  inkLight: "#3D3530",
  muted:    "#9B8E85",
  faint:    "#E8E0D8",
  border:   "#DDD5CC",
  terra:    "#C4622D",
  terraLight:"#F0D5C8",
  gold:     "#C49A2D",
  goldLight:"#F0E5C0",
  sage:     "#4A7C59",
  sageLight:"#D4E8DA",
  slate:    "#3D5166",
  slateLight:"#D0DCE8",
  rose:     "#C4445A",
  roseLight:"#F0CDD4",
};

export const FontLoader = () => {
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,700;0,900;1,500;1,700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap";
    document.head.appendChild(link);
    document.body.style.margin = "0";
    document.body.style.background = T.cream;
  }, []);
  return null;
};

export const skills = [
  { name:"Python",             cat:"Technical", level:82, color:T.sage  },
  { name:"SQL",                cat:"Technical", level:68, color:T.gold  },
  { name:"Data Visualisation", cat:"Technical", level:54, color:T.gold  },
  { name:"Machine Learning",   cat:"Technical", level:28, color:T.rose  },
  { name:"Communication",      cat:"Soft",      level:80, color:T.sage  },
  { name:"Problem Solving",    cat:"Soft",      level:88, color:T.sage  },
  { name:"Tableau",            cat:"Tools",     level:38, color:T.rose  },
  { name:"Excel",              cat:"Tools",     level:92, color:T.sage  },
  { name:"Statistics",         cat:"Technical", level:45, color:T.gold  },
  { name:"Git",                cat:"Tools",     level:62, color:T.slate },
];

export const roadmap = [
  { stage:1, week:"Weeks 1–2", title:"Python & Data Foundations",  pct:100, color:T.sage,
    skills:["Python","Pandas","NumPy"], topics:["DataFrames","Array ops","Wrangling"],
    resource:"Kaggle Python Course", project:"EDA on E-commerce Dataset" },
  { stage:2, week:"Weeks 3–4", title:"SQL Mastery",                 pct:72,  color:T.gold,
    skills:["Advanced SQL","CTEs","Window Functions"], topics:["Joins","Subqueries","Optimisation"],
    resource:"Mode Analytics SQL", project:"BI Dashboard from Raw DB" },
  { stage:3, week:"Weeks 5–6", title:"Visualisation Lab",           pct:30,  color:T.terra,
    skills:["Tableau","Matplotlib","Seaborn"], topics:["Chart design","Dashboards","Storytelling"],
    resource:"Storytelling with Data", project:"Executive Sales Dashboard" },
  { stage:4, week:"Weeks 7–8", title:"Machine Learning Primer",     pct:0,   color:T.slate,
    skills:["Scikit-learn","Feature Eng.","Model Eval"], topics:["Supervised learning","Cross-val","Metrics"],
    resource:"Hands-On ML (O'Reilly)", project:"Churn Prediction Model" },
  { stage:5, week:"Weeks 9–10",title:"Portfolio & Interview Prep",  pct:0,   color:T.rose,
    skills:["GitHub","Presentation","Case Studies"], topics:["Portfolio site","Mock interviews","Storytelling"],
    resource:"DataTalks.Club", project:"End-to-End Pipeline + Demo Day" },
];

export const modules = [
  { name:"Python Fundamentals", done:true,  active:false, score:94 },
  { name:"Pandas & NumPy",      done:true,  active:false, score:88 },
  { name:"SQL Basics",          done:true,  active:false, score:91 },
  { name:"Advanced SQL",        done:false, active:true,  score:null },
  { name:"Data Visualisation",  done:false, active:false, score:null },
  { name:"Statistics",          done:false, active:false, score:null },
  { name:"Machine Learning",    done:false, active:false, score:null },
  { name:"Capstone Project",    done:false, active:false, score:null },
];
