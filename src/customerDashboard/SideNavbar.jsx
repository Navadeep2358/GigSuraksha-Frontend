import "./SideNavbar.css";
import { useNavigate } from "react-router-dom";

function SideNavbar({ open }) {

  const navigate = useNavigate();

  const logout = () => {

    localStorage.removeItem("user");
    navigate("/");

  };

  return (

    <div className={`sidebar ${open ? "open" : ""}`}>

      <h2 className="menu-title">
        Menu
      </h2>

      <button className="menu-item">
        📊 Dashboard
      </button>

      <button className="menu-item">
        👤 Profile
      </button>

      <button
        className="menu-item logout"
        onClick={logout}
      >
        🚪 Logout
      </button>

    </div>

  );

}

export default SideNavbar;