import "./section1.css";
import Lottie from "lottie-react";
import deliveryAnimation from "../assets/delivery.json";
import { motion } from "framer-motion";

function Section1(){

return(

<div className="hero">

{/* LEFT SIDE */}

<motion.div
className="hero-left"
initial={{opacity:0,x:-80}}
animate={{opacity:1,x:0}}
transition={{duration:0.9}}
>

<h1 className="hero-title">
GigSuraksha
</h1>

<p className="hero-tagline">
AI-Powered Income Protection for India's Gig Workers
</p>

<p className="hero-desc">

GigSuraksha is designed to protect delivery partners from **income loss caused by
weather disruptions** such as heavy rain, heat waves, storms and pollution.

Our AI continuously analyzes **real-time weather data and gig activity**
to automatically trigger **income protection payouts**, ensuring that
gig workers never lose their earnings due to unpredictable conditions.

</p>


<div className="hero-features">

<motion.span whileHover={{scale:1.08}}>
🌧 Rain Protection
</motion.span>

<motion.span whileHover={{scale:1.08}}>
🔥 Heat Wave Alerts
</motion.span>

<motion.span whileHover={{scale:1.08}}>
🌪 Storm Compensation
</motion.span>

<motion.span whileHover={{scale:1.08}}>
📊 AI Risk Detection
</motion.span>

</div>


<div className="hero-buttons">

<motion.button
className="primary"
whileHover={{scale:1.07}}
whileTap={{scale:0.95}}
>
Get Protection
</motion.button>

<motion.button
className="secondary"
whileHover={{scale:1.07}}
whileTap={{scale:0.95}}
>
Learn More
</motion.button>

</div>

</motion.div>


{/* RIGHT SIDE */}

<motion.div
className="hero-right"
initial={{opacity:0,x:80}}
animate={{opacity:1,x:0}}
transition={{duration:0.9}}
>

<div className="animation-wrapper">

{/* glowing background */}
<div className="bike-glow"></div>

<Lottie
animationData={deliveryAnimation}
loop={true}
className="delivery-animation"
/>


{/* floating weather icons */}

<div className="weather sun">☀</div>
<div className="weather rain">🌧</div>
<div className="weather wind">💨</div>
<div className="weather thunder">⚡</div>

{/* floating clouds */}

<div className="cloud cloud1">☁</div>
<div className="cloud cloud2">☁</div>

</div>

</motion.div>

</div>

)

}

export default Section1;