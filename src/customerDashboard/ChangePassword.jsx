import "../pages/Login.css"; // reuse login styles
import { useState } from "react";

function ChangePassword(){

const [currentPassword,setCurrentPassword] = useState("");
const [newPassword,setNewPassword] = useState("");
const [confirmPassword,setConfirmPassword] = useState("");

const changePassword = async (e)=>{

e.preventDefault();

if(newPassword !== confirmPassword){
alert("Passwords do not match");
return;
}

const email = JSON.parse(localStorage.getItem("user")).email;

const res = await fetch(
"http://localhost:5000/api/auth/change-password",
{
method:"PUT",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
email,
currentPassword,
newPassword
})
}
);

const data = await res.json();

alert(data.message);

};

return(

<div className="login-page">

<div className="login-container">

<h2>Change Password</h2>

<p className="login-subtitle">
Update your GigSuraksha account password
</p>

<form
className="login-form"
onSubmit={changePassword}
>

<input
type="password"
placeholder="Current Password"
value={currentPassword}
onChange={(e)=>setCurrentPassword(e.target.value)}
required
/>

<input
type="password"
placeholder="New Password"
value={newPassword}
onChange={(e)=>setNewPassword(e.target.value)}
required
/>

<input
type="password"
placeholder="Confirm Password"
value={confirmPassword}
onChange={(e)=>setConfirmPassword(e.target.value)}
required
/>

<button
className="login-btn-main"
type="submit"
>
Update Password
</button>

</form>

</div>

</div>

)

}

export default ChangePassword;