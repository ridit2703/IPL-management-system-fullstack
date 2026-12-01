// import useAuth from "../../hooks/useAuth";

// function Navbar() {
//   const { user } = useAuth();

//   return (
//     <header className="navbar">
//       <div className="navbar-brand">
//         <h2>IPL Manager</h2>
//       </div>

//       <div className="navbar-user">
//         <span>{user?.name || "User"}</span>
//         <span className="user-role">
//           {user?.role || "user"}
//         </span>
//       </div>
//     </header>
//   );
// }

// export default Navbar;

// import { Link, NavLink, useNavigate } from "react-router-dom";
// import useAuth from "../../hooks/useAuth";
// import "./Navbar.css";

// function Navbar() {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logout();
//     navigate("/login", { replace: true });
//   };

//   if (!user) return null;

//   return (
//     <nav className="navbar">
//       <Link to="/dashboard" className="navbar-brand">
//         IPL Management
//       </Link>

//       <div className="navbar-links">
//         <NavLink to="/dashboard">Dashboard</NavLink>
//         <NavLink to="/teams">Teams</NavLink>
//         <NavLink to="/players">Players</NavLink>

//         {user.role === "admin" && (
//           <NavLink to="/admin">Admin Panel</NavLink>
//         )}

//         {user.role === "owner" && (
//           <>
//             <NavLink to="/owner/profile">My Profile</NavLink>
//             <NavLink to="/owner/my-team">My Team</NavLink>
//           </>
//         )}

//         {user.role === "player" && (
//           <NavLink to="/player/profile">My Profile</NavLink>
//         )}
//       </div>

//       <div className="navbar-user">
//         <span>
//           {user.name} ({user.role})
//         </span>

//         <button onClick={handleLogout}>
//           Logout
//         </button>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;


import { Link, NavLink, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import "./Navbar.css";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  if (!user) return null;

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

        {user.role === "admin" && (
          <>
            <NavLink to="/admin">Admin Panel</NavLink>
            <NavLink to="/matches/create">Create Match</NavLink>
          </>
        )}

        {user.role === "owner" && (
          <>
            <NavLink to="/owner/profile">My Profile</NavLink>
            <NavLink to="/owner/my-team">My Team</NavLink>
          </>
        )}

        {user.role === "player" && (
          <NavLink to="/player/profile">My Profile</NavLink>
        )}
      </div>

      <div className="navbar-user">
        <span>
          {user.name} ({user.role})
        </span>

        <button onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
