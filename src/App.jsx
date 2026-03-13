import { Routes, Route } from "react-router-dom";

import TopNavbar from "./components/TopNavbar";
import Footer from "./components/Footer";

import Section1 from "./loginPage/section1";

import Login from "./pages/Login";
import Register from "./pages/Register";

import Home from "./customerDashboard/Home";

function App() {

  return (

    <Routes>

      {/* Landing Page */}
      <Route
        path="/"
        element={
          <>
            <TopNavbar />
            <Section1 />
            <Footer />
          </>
        }
      />

      {/* Login Page */}
      <Route
        path="/login"
        element={
          <>
            <TopNavbar />
            <Login />
            <Footer />
          </>
        }
      />

      {/* Register Page */}
      <Route
        path="/register"
        element={
          <>
            <TopNavbar />
            <Register />
            <Footer />
          </>
        }
      />

      {/* Customer Dashboard */}
      <Route
        path="/customer/home"
        element={<Home />}
      />

    </Routes>

  );

}

export default App;