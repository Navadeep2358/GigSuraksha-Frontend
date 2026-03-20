import "./SideNavbar.css";
import { useNavigate } from "react-router-dom";

function SideNavbar({ open }) {

  const navigate = useNavigate();

  const logout = () => {

    sessionStorage.clear();

    navigate("/", { replace: true });

  };

  return (

    <div className={"sidebar " + (open ? "open" : "")}>

      <h2 className="menu-title">Menu</h2>

      <button
        className="menu-item"
        onClick={() => navigate("/customer/home")}
      >
        📊 Dashboard
      </button>

      <button
        className="menu-item"
        onClick={() => navigate("/customer/profile")}
      >
        👤 Profile
      </button>

      <button
        className="menu-item"
        onClick={() => navigate("/customer/change-password")}
      >
        🔐 Change Password
      </button>

      <button
        className="menu-item"
        onClick={() => navigate("/customer/platform")}
      >
        🚚 Platform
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