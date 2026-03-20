import "./section3.css";
import { motion } from "framer-motion";

function Section3(){

return(

<div className="solution-section">

<h2 className="solution-title">
How GigSuraksha Protects Your Income
</h2>

<div className="solution-cards">

<motion.div className="solution-card" whileHover={{scale:1.05}}>

<div className="solution-icon">🌦</div>

<h3>Weather Monitoring</h3>

<p>
Real-time weather and environmental data tracking.
</p>

</motion.div>

<div className="arrow">➜</div>

<motion.div className="solution-card" whileHover={{scale:1.05}}>

<div className="solution-icon">🤖</div>

<h3>AI Risk Analysis</h3>

<p>
AI predicts income disruption risks for gig workers.
</p>

</motion.div>

<div className="arrow">➜</div>

<motion.div className="solution-card" whileHover={{scale:1.05}}>

<div className="solution-icon">💰</div>

<h3>Automatic Compensation</h3>

<p>
Income protection payouts are triggered automatically.
</p>

</motion.div>

</div>

</div>

)

}

export default Section3;