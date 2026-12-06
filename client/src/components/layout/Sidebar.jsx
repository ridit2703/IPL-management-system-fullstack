// import { NavLink } from "react-router-dom";
// import useAuth from "../../hooks/useAuth";
// import "./Sidebar.css";
// function Sidebar() {
//   const { user } = useAuth();

//   return (
//     <aside className="sidebar">
//       <h3>Menu</h3>

//       <nav>
//         <NavLink to="/dashboard">Dashboard</NavLink>
//         <NavLink to="/teams">Teams</NavLink>
//         <NavLink to="/players">Players</NavLink>
//         <NavLink to="/matches">Matches</NavLink>
//         <NavLink to="/points-table">Points Table</NavLink>

//         {user?.role === "owner" && (
//           <>
//             <NavLink to="/owner/profile">My Profile</NavLink>
//             <NavLink to="/owner/my-team">My Team</NavLink>
//           </>
//         )}

//         {user?.role === "player" && (
//           <NavLink to="/player/profile">My Profile</NavLink>
//         )}

//         {user?.role === "admin" && (
//           <NavLink to="/admin">Admin Panel</NavLink>
//         )}
//       </nav>
//     </aside>
//   );
// }

// export default Sidebar;


import { NavLink } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import "./Sidebar.css";

function Sidebar() {
  const { user } = useAuth();

  // Hide sidebar when user is not logged in
  if (!user) return null;

  return (
    <aside className="sidebar">
      <h3>Menu</h3>

      <nav className="sidebar-nav">
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/teams">Teams</NavLink>
        <NavLink to="/players">Players</NavLink>
        <NavLink to="/matches">Matches</NavLink>
        <NavLink to="/points-table">Points Table</NavLink>

        {user.role === "owner" && (
          <div className="sidebar-section">
            <span className="sidebar-section-title">Owner</span>
            <NavLink to="/owner/profile">My Profile</NavLink>
            <NavLink to="/owner/my-team">My Team</NavLink>
          </div>
        )}

        {user.role === "player" && (
          <div className="sidebar-section">
            <span className="sidebar-section-title">Player</span>
            <NavLink to="/player/profile">My Profile</NavLink>
          </div>
        )}

        {user.role === "admin" && (
          <div className="sidebar-section">
            <span className="sidebar-section-title">Administration</span>
            <NavLink to="/admin">Admin Panel</NavLink>
          </div>
        )}
      </nav>
    </aside>
  );
}

export default Sidebar;
