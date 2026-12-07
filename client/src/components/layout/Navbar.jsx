

import { Link, NavLink, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import "./Navbar.css";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // if (!user) return null;

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  // return (
  //   <nav className="navbar">
  //     <Link to="/dashboard" className="navbar-brand">
  //       IPL Management
  //     </Link>

  //     <div className="navbar-links">
  //       <NavLink to="/dashboard">Dashboard</NavLink>
  //       <NavLink to="/teams">Teams</NavLink>
  //       <NavLink to="/players">Players</NavLink>
  //       <NavLink to="/matches">Matches</NavLink>

  //       {user.role === "admin" && (
  //         <NavLink to="/admin">Admin</NavLink>
  //       )}

  //       {user.role === "owner" && (
  //         <NavLink to="/owner/profile">My Profile</NavLink>
  //       )}

  //       {user.role === "player" && (
  //         <NavLink to="/player/profile">My Profile</NavLink>
  //       )}
  //     </div>

  //     <button onClick={handleLogout} className="navbar-logout">
  //       Logout
  //     </button>
  //   </nav>
  // );




return (
  <nav className="navbar">
    <Link to="/dashboard" className="navbar-brand">
      IPL Management
    </Link>

    <div className="navbar-links">
      <NavLink to="/dashboard">Dashboard</NavLink>
      <NavLink to="/teams">Teams</NavLink>
      <NavLink to="/players">Players</NavLink>
      <NavLink to="/matches">Matches</NavLink>

      {user?.role === "admin" && (
        <NavLink to="/admin">Admin</NavLink>
      )}

      {user?.role === "owner" && (
        <NavLink to="/owner/profile">My Profile</NavLink>
      )}

      {user?.role === "player" && (
        <NavLink to="/player/profile">My Profile</NavLink>
      )}
    </div>

    {user ? (
      <button onClick={handleLogout} className="navbar-logout">
        Logout
      </button>
    ) : (
      <div className="navbar-auth-links">
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </div>
    )}
  </nav>
);

}


export default Navbar;
