import "./TopNavbar.css";
import logo from "../assets/logo.png";

function TopNavbar({ menuOpen, setMenuOpen }) {

return(

<div className="admin-topbar">

<div className="top-left">

<button
className="menu-btn"
onClick={()=>setMenuOpen(!menuOpen)}
>
☰
</button>

<img src={logo} className="admin-logo"/>

<span className="admin-title">
GigSuraksha Admin
</span>

</div>


<div className="top-right">

<span className="welcome-text">
Welcome Admin
</span>

<div className="profile-icon">
A
</div>

</div>

</div>

);

}

export default TopNavbar;