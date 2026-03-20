import "./section4.css";
import { motion } from "framer-motion";

function Section4(){

return(

<div className="how-section">

<h2 className="how-title">
Simple 4-Step Protection Process
</h2>

<div className="steps">

<motion.div className="step" whileHover={{scale:1.05}}>

<div className="step-icon">📝</div>

<h3>Step 1</h3>

<p>Register on GigSuraksha platform</p>

</motion.div>

<div className="step-arrow">→</div>

<motion.div className="step" whileHover={{scale:1.05}}>

<div className="step-icon">📡</div>

<h3>Step 2</h3>

<p>AI monitors weather & environmental risks</p>

</motion.div>

<div className="step-arrow">→</div>

<motion.div className="step" whileHover={{scale:1.05}}>

<div className="step-icon">⚙</div>

<h3>Step 3</h3>

<p>Risk detected and claim triggered</p>

</motion.div>

<div className="step-arrow">→</div>

<motion.div className="step" whileHover={{scale:1.05}}>

<div className="step-icon">💳</div>

<h3>Step 4</h3>

<p>Compensation credited instantly</p>

</motion.div>

</div>

</div>

)

}

export default Section4;