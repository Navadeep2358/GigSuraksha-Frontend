/*
PageInfo Component

Displays information about GigSuraksha platform
Explains how the system protects gig workers
*/

import "./PageInfo.css";
import { motion } from "framer-motion";

function PageInfo(){

  return(

    <div className="info-page">

      <motion.div
        className="info-container"
        initial={{opacity:0, y:50}}
        animate={{opacity:1, y:0}}
        transition={{duration:0.7}}
      >

        <h1>GigSuraksha</h1>

        <p className="tagline">
          AI Powered Income Protection for India's Gig Workers
        </p>

        <div className="info-content">

          <div className="info-card">

            <h3>Weather Risk Protection</h3>

            <p>
              Our AI monitors extreme weather conditions like heavy rain,
              heat waves, and floods that stop delivery partners from working.
              When disruptions occur, GigSuraksha automatically triggers
              income protection.
            </p>

          </div>

          <div className="info-card">

            <h3>AI Risk Detection</h3>

            <p>
              Using predictive AI models, GigSuraksha analyzes local
              environmental risks and calculates affordable weekly
              protection plans for gig workers.
            </p>

          </div>

          <div className="info-card">

            <h3>Instant Automated Payouts</h3>

            <p>
              When disruptions are detected, the system automatically
              processes insurance claims and sends payouts instantly,
              ensuring workers never lose their income.
            </p>

          </div>

        </div>

      </motion.div>

    </div>

  )

}

export default PageInfo