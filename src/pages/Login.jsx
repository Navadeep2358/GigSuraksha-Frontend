/*
Login Page Component

Allows delivery partners to login using
Email OR Mobile Number and Password
*/

import "./Login.css";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Login(){

  const navigate = useNavigate();

  const [identifier,setIdentifier] = useState("");
  const [password,setPassword] = useState("");
  const [loading,setLoading] = useState(false);

  const handleLogin = async (e) => {

    e.preventDefault();

    if(!identifier || !password){
      alert("Please fill all fields");
      return;
    }

    try{

      setLoading(true);

      const res = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method:"POST",
          headers:{
            "Content-Type":"application/json"
          },
          body:JSON.stringify({
            identifier,
            password
          })
        }
      );

      const data = await res.json();

      setLoading(false);

      if(data.message === "Login successful"){

        localStorage.setItem(
          "user",
          JSON.stringify(data.user)
        );

        navigate("/customer/home");

      }else{

        alert(data.message);

      }

    }catch(err){

      console.log(err);
      alert("Server error");
      setLoading(false);

    }

  };

  return(

    <div className="login-page">

      <motion.div
        className="login-container"
        initial={{opacity:0, y:40}}
        animate={{opacity:1, y:0}}
        transition={{duration:0.6}}
      >

        <h2>Login to GigSuraksha</h2>

        <p className="login-subtitle">
          Protect your income with AI powered insurance
        </p>

        <form
          className="login-form"
          onSubmit={handleLogin}
        >

          {/* Email or Mobile */}

          <input
            type="text"
            placeholder="Email or Mobile Number"
            value={identifier}
            onChange={(e)=>setIdentifier(e.target.value)}
            required
          />

          {/* Password */}

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            required
          />

          <div className="forgot-section">
            <Link to="/forgot-password">
              Forgot Password?
            </Link>
          </div>

          <button
            className="login-btn-main"
            type="submit"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <p className="register-text">

          Don't have an account?

          <Link to="/register">
            Register
          </Link>

        </p>

      </motion.div>

    </div>

  )

}

export default Login;