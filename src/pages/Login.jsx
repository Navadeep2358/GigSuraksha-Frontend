import "./Login.css";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Login(){

const navigate = useNavigate();

const [identifier,setIdentifier] = useState("");
const [password,setPassword] = useState("");
const [loading,setLoading] = useState(false);
const [isAdminOTP,setIsAdminOTP] = useState(false);
const [otp,setOtp] = useState(["","","","","",""]);


/* PREVENT LOGIN PAGE IF ALREADY LOGGED IN */

useEffect(()=>{

const user = sessionStorage.getItem("user");
const admin = sessionStorage.getItem("admin");

if(user){
navigate("/customer/home",{replace:true});
return;
}

if(admin){
navigate("/admin/dashboard",{replace:true});
}

},[navigate]);



/* BLOCK BACK BUTTON */

useEffect(()=>{

window.history.pushState(null,null,window.location.href);

window.onpopstate = function(){
window.history.go(1);
};

},[]);



/* OTP INPUT */

const handleOtpChange = (value,index)=>{

if(isNaN(value)) return;

const newOtp=[...otp];
newOtp[index]=value;

setOtp(newOtp);

if(value && index < 5){
document.getElementById(`otp-${index+1}`)?.focus();
}

};



/* LOGIN */

const handleLogin = async (e)=>{

e.preventDefault();

try{

setLoading(true);

const res = await fetch(
"http://localhost:5000/api/auth/login",
{
method:"POST",
headers:{
"Content-Type":"application/json"
},
credentials:"include",
body:JSON.stringify({
identifier,
password
})
}
);

const data = await res.json();

setLoading(false);


/* USER LOGIN */

if(data.role === "user"){

sessionStorage.setItem(
"user",
JSON.stringify(data.user)
);

/* REMOVE LOGIN PAGE FROM HISTORY */

navigate("/customer/home",{replace:true});

}


/* ADMIN LOGIN */

else if(data.role === "admin"){

setIsAdminOTP(true);

}

else{

alert(data.message || "Login failed");

}

}catch(err){

console.log(err);
alert("Server error");
setLoading(false);

}

};



/* ADMIN OTP */

const verifyAdminOTP = async (e)=>{

e.preventDefault();

const otpValue = otp.join("");

if(!otpValue){
alert("Enter OTP");
return;
}

try{

setLoading(true);

const res = await fetch(
"http://localhost:5000/api/admin/verify-otp",
{
method:"POST",
headers:{
"Content-Type":"application/json"
},
credentials:"include",
body:JSON.stringify({ otp:otpValue })
}
);

const data = await res.json();

setLoading(false);

if(data.message === "Admin login successful"){

sessionStorage.setItem(
"admin",
JSON.stringify({role:"admin"})
);

/* REMOVE LOGIN PAGE FROM HISTORY */

navigate("/admin/dashboard",{replace:true});

}else{

alert(data.message);

}

}catch(err){

console.log(err);
alert("OTP verification failed");
setLoading(false);

}

};


return(

<div className="login-page">

<motion.div
className="login-container"
initial={{opacity:0,y:40}}
animate={{opacity:1,y:0}}
transition={{duration:0.6}}
>

<h2>Login to GigSuraksha</h2>

<p className="login-subtitle">
Protect your income with AI powered insurance
</p>


{/* LOGIN FORM */}

{!isAdminOTP && (

<form className="login-form" onSubmit={handleLogin}>

<input
type="text"
placeholder="Email or Mobile Number"
value={identifier}
onChange={(e)=>setIdentifier(e.target.value)}
required
/>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
required
/>

<div className="forgot-section">
<Link to="/forgot-password">Forgot Password?</Link>
</div>

<button
className="login-btn-main"
type="submit"
disabled={loading}
>

{loading ? "Logging in..." : "Login"}

</button>

</form>

)}


{/* ADMIN OTP */}

{isAdminOTP && (

<form className="login-form" onSubmit={verifyAdminOTP}>

<p style={{marginBottom:"10px"}}>Enter Admin OTP</p>

<div className="otp-inputs">

{otp.map((data,index)=>(

<input
key={index}
id={`otp-${index}`}
type="text"
maxLength="1"
value={data}
onChange={(e)=>handleOtpChange(e.target.value,index)}
/>

))}

</div>

<button
className="login-btn-main"
type="submit"
disabled={loading}
>

{loading ? "Verifying..." : "Verify OTP"}

</button>

</form>

)}

<p className="register-text">
Don't have an account? <Link to="/register">Register</Link>
</p>

</motion.div>

</div>

);

}

export default Login;