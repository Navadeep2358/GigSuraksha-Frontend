import "./SideNavbar.css";
import { useNavigate } from "react-router-dom";

function SideNavbar({ menuOpen }) {

  const navigate = useNavigate();

 const logout = async () => {

try{

await fetch(
"http://localhost:5000/api/admin/logout",
{
method:"POST",
credentials:"include"
}
);

}catch(err){
console.log(err);
}

sessionStorage.clear();

navigate("/",{replace:true});

};

  return(

    <div className={`admin-sidebar ${menuOpen ? "open" : "closed"}`}>

      <ul>
        <li>Dashboard</li>
        <li>Users</li>
        <li>Weather Alerts</li>
        <li>Compensation</li>
        <li>Reports</li>
      </ul>

      <button
        className="logout-btn"
        onClick={logout}
      >
        Logout
      </button>

    </div>

  )

}

export default SideNavbar;