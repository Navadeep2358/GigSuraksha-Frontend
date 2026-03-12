import "./Home.css";
import { motion } from "framer-motion";

function Home(){

  return(

    <div className="home-page">

      <motion.div
        className="construction-box"
        initial={{scale:0.8, opacity:0}}
        animate={{scale:1, opacity:1}}
        transition={{duration:0.6}}
      >

        <h1>🚧 Dashboard Under Construction</h1>

        <p>
          We're building something amazing for gig workers.
        </p>

        <p className="sub-text">
          GigSuraksha dashboard will soon show
          weather risk alerts, income protection
          and smart compensation tracking.
        </p>

        <div className="loader"></div>

      </motion.div>

    </div>

  )

}

export default Home;