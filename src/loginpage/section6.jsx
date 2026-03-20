import "./section6.css";
import { motion } from "framer-motion";

function Section6(){

return(

<div className="impact-section">

<h2 className="impact-title">
Why GigSuraksha
</h2>

<p className="impact-desc">
India’s first AI-powered income protection platform for gig workers.
</p>

<div className="impact-cards">

<motion.div className="impact-card" whileHover={{scale:1.05}}>

<h3>50,000+</h3>
<p>Gig Workers Protected</p>

</motion.div>

<motion.div className="impact-card" whileHover={{scale:1.05}}>

<h3>95%</h3>
<p>Automated Claims Processing</p>

</motion.div>

<motion.div className="impact-card" whileHover={{scale:1.05}}>

<h3>₹10M+</h3>
<p>Income Loss Prevented</p>

</motion.div>

</div>

</div>

)

}

export default Section6;