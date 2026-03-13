/*
Top Navbar Component

Left side  : GigSuraksha Logo + Website Name
Right side : Login + Register buttons

Uses framer-motion for smooth navbar animation
*/

import "./TopNavbar.css";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

function TopNavbar() {

  return (

    <motion.nav
      className="navbar"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >

      <div className="nav-container">

        {/* Left Section */}

        <div className="logo-section">

          <img src={logo} alt="GigSuraksha Logo"/>

          <h1 className="site-name">
            GigSuraksha
          </h1>

        </div>

        {/* Right Section */}

        <div className="nav-buttons">

          <Link to="/login">
            <button className="login-btn">
              Login
            </button>
          </Link>

          <Link to="/register">
            <button className="register-btn">
              Register
            </button>
          </Link>

        </div>

      </div>

    </motion.nav>

  );
}

export default TopNavbar;