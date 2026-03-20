import "./section2.css";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

function Section2(){

const risks=[

{
title:"Heavy Rain",
desc:"Rain and storms stop deliveries and reduce earnings.",
img:"https://images.unsplash.com/photo-1500375592092-40eb2168fd21"
},

{
title:"Heat Waves",
desc:"Extreme heat conditions make outdoor delivery dangerous.",
img:"https://images.unsplash.com/photo-1506744038136-46273834b3fb"
},

{
title:"Air Pollution",
desc:"High pollution levels affect gig worker health.",
img:"https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c"
},

{
title:"City Shutdowns",
desc:"Restrictions reduce gig opportunities and income.",
img:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
}

];

const [index,setIndex]=useState(0);

/* auto slide */

useEffect(()=>{

const timer=setInterval(()=>{
setIndex(prev => (prev+1)%risks.length);
},4000);

return ()=>clearInterval(timer);

},[]);

const next=()=>setIndex((index+1)%risks.length);
const prev=()=>setIndex((index-1+risks.length)%risks.length);

return(

<section className="risk-section">

<h2 className="risk-heading">
Risks Faced by Gig Workers
</h2>

<div className="slider">

<button className="nav left" onClick={prev}>❮</button>

<div className="viewport">

<motion.div
className="track"
animate={{ x:`-${index*100}%` }}
transition={{duration:0.8,ease:"easeInOut"}}
>

{risks.map((risk,i)=>(

<div
className="slide"
key={i}
style={{backgroundImage:`url(${risk.img})`}}
>

<div className="overlay">

<h3>{risk.title}</h3>

<p>{risk.desc}</p>

</div>

</div>

))}

</motion.div>

</div>

<button className="nav right" onClick={next}>❯</button>

</div>

</section>

)

}

export default Section2;