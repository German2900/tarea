import "./components/components-styles.css";
import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Error404 from "./pages/Error404";

import UserFIndOne from "./pages/users/UserFindOne";
import UserList from "./pages/users/UserList";
import Users from "./pages/users/Users";

import ProtectedRoutes from "./routes/ProtectedRoutes";
import { useAuth } from "./security/authContext";

import Navbar from "./components/Navbar"; 

function App() {
  const { isLoggedIn } = useAuth();

  return (
    <>
      {isLoggedIn ? (
        <>
          <Navbar />
          
          <Routes>
            <Route path="/login" element={<Navigate to="/dashboard" />} />
            <Route path="/" element={<Navigate to="/dashboard" />} />

            <Route element={<ProtectedRoutes isAllowed={isLoggedIn} />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/profile" element={<Profile />} />
            </Route>

            <Route element={<Users />}>
              <Route path="/users" element={<UserList />} />
              <Route path="/users/:id" element={<UserFIndOne />} />
            </Route>

            <Route path="*" element={<Error404 />} />
          </Routes>
        </>
      ) : (
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      )}
    </>
  );
}

export default App;