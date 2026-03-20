import "./TopNavbar.css";
import logo from "../assets/logo.png";

function TopNavbar(props) {

  const user = props.user;
  const toggleSidebar = props.toggleSidebar;

  return (

    <header className="dashboard-navbar">

      <div className="nav-left">

        <button
          className="menu-btn"
          onClick={toggleSidebar}
        >
          ☰
        </button>

        <div className="brand-container">

          <img
            src={logo}
            alt="logo"
            className="nav-logo"
          />

          <span className="brand">
            GigSuraksha
          </span>

        </div>

      </div>

      <div className="nav-right">

        <div className="welcome-text">
          Welcome, <span>{user ? user.name : ""}</span>
        </div>

        <div className="profile-icon">
          👤
        </div>

      </div>

    </header>

  );

}

export default TopNavbar;