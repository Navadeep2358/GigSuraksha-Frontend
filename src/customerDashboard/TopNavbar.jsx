import "./TopNavbar.css";
import logo from "../assets/logo.png";

function TopNavbar({ user, toggleSidebar }) {

  return (

    <header className="dashboard-navbar">

      <div className="nav-left">

        <button className="menu-btn" onClick={toggleSidebar}>
          ☰
        </button>

        <img src={logo} alt="logo" className="nav-logo"/>

        <span className="brand">
          GigSuraksha
        </span>

      </div>


      <div className="nav-right">

        <div className="welcome-text">
          Welcome, <span>{user?.name}</span>
        </div>

        <div className="profile-icon">
          👤
        </div>

      </div>

    </header>

  );
}

export default TopNavbar;