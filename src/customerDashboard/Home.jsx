import "./Home.css";
import { motion } from "framer-motion";
import { useState } from "react";

import TopNavbar from "./TopNavbar";
import SideNavbar from "./SideNavbar";

function Home(){

  const [sidebarOpen,setSidebarOpen] = useState(false);

  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return(

    <div>

      <TopNavbar
        user={user}
        toggleSidebar={toggleSidebar}
      />

      <SideNavbar open={sidebarOpen}/>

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

    </div>

  )

}

export default Home;