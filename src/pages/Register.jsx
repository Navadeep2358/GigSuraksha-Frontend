import "./Register.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showOTP, setShowOTP] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  const [loading, setLoading] = useState(false);

  /* OTP INPUT HANDLER */

  const handleOTPChange = (value, index) => {

    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Move to next input
    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }

  };

  /* REGISTER BUTTON CLICK */

  const registerUser = async () => {

    if (!name || !email || !mobile || !password) {
      alert("Please fill all fields");
      return;
    }

    const passwordRegex =
      /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&]).{6,}$/;

    if (!passwordRegex.test(password)) {
      alert("Password must contain letter, number and special character");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {

      const res = await fetch(
        "http://localhost:5000/api/auth/send-email-otp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ email })
        }
      );

      const data = await res.json();

      if (res.ok) {

        alert(data.message || "OTP sent to email");

        setShowOTP(true);

      } else {

        alert(data.message || "Failed to send OTP");

      }

    } catch (err) {

      console.log(err);
      alert("Server error");

    }

  };

  /* VERIFY OTP */

  const verifyOTP = async () => {

    const enteredOtp = otp.join("");

    if (enteredOtp.length !== 6) {
      alert("Enter 6 digit OTP");
      return;
    }

    setLoading(true);

    try {

      const res = await fetch(
        "http://localhost:5000/api/auth/verify-email-otp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email,
            otp: enteredOtp,
            name,
            mobile,
            password
          })
        }
      );

      const data = await res.json();

      setLoading(false);

      if (res.ok && data.message === "Email verified successfully") {

        alert("Registration Successful");

        navigate("/login");

      } else {

        alert(data.message || "OTP verification failed");

      }

    } catch (err) {

      console.log(err);
      alert("Server error");
      setLoading(false);

    }

  };

  return (

    <div className="register-page">

      <div className="register-container">

        {!showOTP ? (

          <>
            <h2>Create Account</h2>

            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="text"
              placeholder="Mobile Number"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
            />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            <button
              className="register-btn-main"
              onClick={registerUser}
            >
              Register
            </button>

            <p className="login-link">
              Already have an account?
              <Link to="/login"> Login</Link>
            </p>

          </>

        ) : (

          <div className="otp-section">

            <h2>Email Verification</h2>

            <p>Enter the 6 digit OTP sent to your email</p>

            <div className="otp-inputs">

              {otp.map((digit, index) => (

                <input
                  key={index}
                  id={`otp-${index}`}
                  type="text"
                  maxLength="1"
                  value={digit}
                  onChange={(e) =>
                    handleOTPChange(e.target.value, index)
                  }
                />

              ))}

            </div>

            <button
              className="verify-btn"
              onClick={verifyOTP}
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>

          </div>

        )}

      </div>

    </div>

  );

}

export default Register;