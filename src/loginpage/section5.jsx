import "./section5.css";
import { motion } from "framer-motion";

function Section5(){

return(

<div className="pricing-section">

<h2 className="pricing-title">
Protection Plans for Gig Workers
</h2>

<div className="pricing-cards">

<motion.div className="pricing-card bronze" whileHover={{scale:1.05}}>

<h3>Basic Protection Plan</h3>

<div className="price">₹15 / week</div>

<ul>
<li>✔ Weather monitoring</li>
<li>✔ Basic income protection</li>
<li>✔ AI risk detection</li>
</ul>

<button>Get Started</button>

</motion.div>


<motion.div className="pricing-card silver" whileHover={{scale:1.05}}>

<h3>Standard Protection Plan</h3>

<div className="price">₹25 / week</div>

<ul>
<li>✔ AI risk pricing</li>
<li>✔ Location based monitoring</li>
<li>✔ Automated payouts</li>
</ul>

<button>Get Started</button>

</motion.div>


<motion.div className="pricing-card gold" whileHover={{scale:1.05}}>

<h3>Premium Protection Plan</h3>

<div className="price">₹40 / week</div>

<ul>
<li>✔ Full risk coverage</li>
<li>✔ Instant payouts</li>
<li>✔ Priority claims</li>
</ul>

<button>Get Started</button>

</motion.div>

</div>

</div>

)

}

export default Section5;