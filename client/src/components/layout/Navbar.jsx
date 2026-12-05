import { Link, NavLink, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import "./Navbar.css";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  if (!user) return null;

  return (
    <nav className="navbar">
      <Link to="/dashboard">IPL Management</Link>

      <NavLink to="/dashboard">Dashboard</NavLink>
      <NavLink to="/teams">Teams</NavLink>

      <button onClick={handleLogout}>
        Logout
      </button>
    </nav>
  );
}

export default Navbar;

// import { Link, NavLink, useNavigate } from "react-router-dom";
// import useAuth from "../../hooks/useAuth";
// //import { logoutUser } from "../../features/auth/auth.service";
// import "./Navbar.css";

// function Navbar() {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();

//   const handleLogout = async () => {
//     try {
//       await logoutUser();
//     } catch (error) {
//       console.error("Logout failed:", error);
//     } finally {
//       logout();
//       navigate("/login", { replace: true });
//     }
//   };

//   return (
//     <nav className="navbar">
//       <Link to="/dashboard" className="navbar-brand">
//         IPL Management
//       </Link>

//       <div className="navbar-links">
//         <NavLink to="/dashboard">Home</NavLink>
//         <NavLink to="/matches">Matches</NavLink>
//         <NavLink to="/teams">Teams</NavLink>
//         <NavLink to="/players">Players</NavLink>

//         {user?.role === "admin" && (
//           <>
//             <NavLink to="/admin">Admin Panel</NavLink>
//             <NavLink to="/matches/create">Create Match</NavLink>
//           </>
//         )}

//         {user?.role === "owner" && (
//           <>
//             <NavLink to="/owner/profile">My Profile</NavLink>
//             <NavLink to="/owner/my-team">My Team</NavLink>
//           </>
//         )}

//         {user?.role === "player" && (
//           <NavLink to="/player/profile">My Profile</NavLink>
//         )}
//       </div>

//       <div className="navbar-user">
//         {user ? (
//           <>
//             <span>
//               {user.name} ({user.role})
//             </span>

//             <button onClick={handleLogout}>Logout</button>
//           </>
//         ) : (
//           <>
//             <Link to="/login" className="navbar-login">
//               Login
//             </Link>

//             <Link to="/register" className="navbar-register">
//               Register
//             </Link>
//           </>
//         )}
//       </div>
//     </nav>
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
//         <NavLink to="/matches">Matches</NavLink>

//         {user.role === "admin" && (
//           <>
//             <NavLink to="/admin">Admin Panel</NavLink>
//             <NavLink to="/matches/create">Create Match</NavLink>
//           </>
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
