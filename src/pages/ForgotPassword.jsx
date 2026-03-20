import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./ForgotPassword.css";

function ForgotPassword(){

const navigate = useNavigate();

const [step,setStep] = useState(1);

const [email,setEmail] = useState("");

const [otp,setOtp] = useState(["","","","","",""]);

const [password,setPassword] = useState("");
const [confirmPassword,setConfirmPassword] = useState("");

/* OTP INPUT HANDLER */

const handleOtpChange = (value,index) => {

if(isNaN(value)) return;

const newOtp = [...otp];

newOtp[index] = value;

setOtp(newOtp);

if(value && index < 5){

document.getElementById(`otp-${index+1}`).focus();

}

};


/* SEND OTP */

const sendOtp = async () => {

try{

const res = await axios.post(
"http://localhost:5000/api/auth/forgot-password-otp",
{ email }
);

alert(res.data.message);

if(res.data.message === "OTP sent to email"){
setStep(2);
}

}catch(err){

console.log(err);
alert("Server error");

}

};


/* VERIFY OTP */

const verifyOtp = async () => {

const otpValue = otp.join("");

try{

const res = await axios.post(
"http://localhost:5000/api/auth/verify-password-otp",
{ email, otp: otpValue }
);

alert(res.data.message);

if(res.data.message === "OTP verified"){
setStep(3);
}

}catch(err){

console.log(err);
alert("Server error");

}

};


/* CHANGE PASSWORD */

const changePassword = async () => {

if(password !== confirmPassword){

alert("Passwords do not match");

return;

}

const passwordRegex =
/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

if(!passwordRegex.test(password)){

alert("Password must contain uppercase, lowercase, number and special character");

return;

}

try{

const res = await axios.post(
"http://localhost:5000/api/auth/reset-password",
{ email, password }
);

alert(res.data.message);

if(res.data.message === "Password updated successfully"){

navigate("/login");

}

}catch(err){

console.log(err);
alert("Server error");

}

};

return(

<div className="forgot-container">

<div className="forgot-box">

<h2>Forgot Password</h2>


{/* STEP 1 EMAIL */}

{step === 1 && (

<>

<input
type="email"
placeholder="Enter Registered Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<button className="forgot-btn" onClick={sendOtp}>
Send OTP
</button>

</>

)}


{/* STEP 2 OTP */}

{step === 2 && (

<div className="otp-section">

<p>Email : {email}</p>

<div className="otp-inputs">

{otp.map((data,index)=>{

return(

<input
key={index}
id={`otp-${index}`}
type="text"
maxLength="1"
value={data}
onChange={(e)=>handleOtpChange(e.target.value,index)}
/>

)

})}

</div>

<button className="forgot-btn" onClick={verifyOtp}>
Verify OTP
</button>

</div>

)}


{/* STEP 3 RESET PASSWORD */}

{step === 3 && (

<div className="password-section">

<p>Email : {email}</p>

<input
type="password"
placeholder="Enter New Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

<input
type="password"
placeholder="Re-enter Password"
value={confirmPassword}
onChange={(e)=>setConfirmPassword(e.target.value)}
/>

<button className="forgot-btn" onClick={changePassword}>
Change Password
</button>

</div>

)}

</div>

</div>

);

}

export default ForgotPassword;