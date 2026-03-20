import { Navigate, useLocation } from "react-router-dom";

function ProtectedRoute({ children }) {

const location = useLocation();

const user = sessionStorage.getItem("user");
const admin = sessionStorage.getItem("admin");

if(!user && !admin){
return <Navigate to="/login" state={{from:location}} replace />;
}

return children;

}

export default ProtectedRoute;