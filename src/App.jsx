import { Routes, Route } from "react-router-dom";

import TopNavbar from "./components/TopNavbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

/* Landing Page Sections */

import Section1 from "./loginpage/section1";
import Section2 from "./loginpage/section2";
import Section3 from "./loginpage/section3";
import Section4 from "./loginpage/section4";
import Section5 from "./loginpage/section5";
import Section6 from "./loginpage/section6";

/* Auth Pages */

import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";

/* Customer Dashboard */

import Home from "./customerDashboard/Home";
import Profile from "./customerDashboard/Profile";
import ChangePassword from "./customerDashboard/ChangePassword";

/* Admin Dashboard */

import AdminDashboard from "./adminDashboard/section1";

function App(){

return(

<Routes>

{/* Landing Page */}

<Route
path="/"
element={
<> <TopNavbar /> <Section1 /> <Section2 /> <Section3 /> <Section4 /> <Section5 /> <Section6 />

<Footer />
</>
}
/>

{/* Login */}

<Route
path="/login"
element={
<> <TopNavbar /> <Login />

<Footer />
</>
}
/>

{/* Register */}

<Route
path="/register"
element={
<> <TopNavbar /> <Register />

<Footer />
</>
}
/>

{/* Forgot Password */}

<Route
path="/forgot-password"
element={
<> <TopNavbar /> <ForgotPassword />

<Footer />
</>
}
/>

{/* Customer Routes */}

<Route
path="/customer/home"
element={ <ProtectedRoute> <Home/> </ProtectedRoute>
}
/>

<Route
path="/customer/profile"
element={ <ProtectedRoute> <Profile/> </ProtectedRoute>
}
/>

<Route
path="/customer/change-password"
element={ <ProtectedRoute> <ChangePassword/> </ProtectedRoute>
}
/>

{/* Admin */}

<Route
path="/admin/dashboard"
element={ <ProtectedRoute> <AdminDashboard/> </ProtectedRoute>
}
/>

{/* 404 */}

<Route
path="*"
element={
<> <TopNavbar />

<div style={{padding:"120px",textAlign:"center"}}>
<h1>404 Page Not Found</h1>
</div>
<Footer />
</>
}
/>

</Routes>

)

}

export default App;
