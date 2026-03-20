import { useState } from "react";
import TopNavbar from "./TopNavbar";
import SideNavbar from "./SideNavbar";
import "./section1.css";

function Section1(){

  const [menuOpen,setMenuOpen] = useState(true);

  return(

    <div className="admin-container">

      <TopNavbar
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      <SideNavbar
        menuOpen={menuOpen}
      />

      <div className="admin-content">

        <h1>Admin Dashboard</h1>

        <div className="admin-cards">

          <div className="admin-card">
            <h3>Total Workers</h3>
            <p>128</p>
          </div>

          <div className="admin-card">
            <h3>Active Today</h3>
            <p>84</p>
          </div>

          <div className="admin-card">
            <h3>Weather Alerts</h3>
            <p>3</p>
          </div>

          <div className="admin-card">
            <h3>Compensation Requests</h3>
            <p>12</p>
          </div>

        </div>

      </div>

    </div>

  )

}

export default Section1;