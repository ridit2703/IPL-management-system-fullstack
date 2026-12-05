

// import { Navigate, Route, Routes } from "react-router-dom";

// import Login from "../features/auth/pages/Login";
// import Register from "../features/auth/pages/Register";
// import Dashboard from "../features/dashboard/pages/Dashboard";

// import ProtectedRoute from "./ProtectedRoute";
// import RoleRoute from "./RoleRoute";

// import AdminDashboard from "../features/admin/pages/AdminDashboard";

// import Teams from "../features/team/pages/Teams";
// import TeamDetails from "../features/team/pages/TeamDetails";
// import CreateTeam from "../features/team/pages/CreateTeam";
// import EditTeam from "../features/team/pages/EditTeam";

// import Players from "../features/player/pages/Players";
// import PlayerDetails from "../features/player/pages/PlayerDetails";
// import CreatePlayer from "../features/player/pages/CreatePlayer";
// import EditPlayer from "../features/player/pages/EditPlayer";


// import CreateMatch from "../features/match/pages/CreateMatch";
// import Matches from "../features/match/pages/Matches";
// import MatchDetails from "../features/match/pages/MatchDetails";
// import EditMatch from "../features/match/pages/EditMatch";

// import CreateInvitation from "../features/invitation/pages/CreateInvitation";
// import AcceptInvitation from "../features/invitation/pages/AcceptInvitation";


// function AppRoutes() {
//   return (
//     <Routes>
//       {/* Public routes */}
//       <Route path="/" element={<Navigate to="/dashboard" replace />} />
//       <Route path="/login" element={<Login />} />
//       <Route path="/register" element={<Register />} />

//       <Route path="/accept-invitation" element={<AcceptInvitation />} />


//       {/* Public dashboard */}
//       <Route path="/dashboard" element={<Dashboard />} />

//       {/* Public viewing routes */}
//       <Route path="/teams" element={<Teams />} />
//       <Route path="/teams/:id" element={<TeamDetails />} />

//       <Route path="/players" element={<Players />} />
//       <Route path="/players/:id" element={<PlayerDetails />} />

//       <Route path="/matches" element={<Matches />} />
//       <Route path="/matches/:id" element={<MatchDetails />} />




//       {/* All authenticated users */}
//       <Route element={<ProtectedRoute />}>
//         <Route path="/dashboard" element={<Dashboard />} />

//         {/* Teams - everyone can view */}
//         <Route path="/teams" element={<Teams />} />
//         <Route path="/teams/:id" element={<TeamDetails />} />

//         {/* Players - everyone can view */}
//         <Route path="/players" element={<Players />} />
//         <Route path="/players/:id" element={<PlayerDetails />} />

//         {/* Owner-only routes */}
//         <Route element={<RoleRoute allowedRoles={["owner"]} />}>
//           <Route path="/owner/profile" element={<div>Owner Profile</div>} />
//           <Route path="/owner/my-team" element={<div>My Team</div>} />
//         </Route>

//         <Route path="/matches" element={<Matches />} />
//         <Route path="/matches/:id" element={<MatchDetails />} />

//         {/* Admin-only routes */}
//         <Route element={<RoleRoute allowedRoles={["admin"]} />}>
//           <Route path="/admin" element={<AdminDashboard />} />

//           <Route
//     path="/admin/invitations/create"
//     element={<CreateInvitation />}
//   />

//           <Route path="/teams/create" element={<CreateTeam />} />
//           <Route path="/teams/edit/:id" element={<EditTeam />} />

//           <Route path="/players/create" element={<CreatePlayer />} />
//           <Route path="/players/edit/:id" element={<EditPlayer />} />

//           <Route path="/matches/create" element={<CreateMatch />} />
//           <Route path="/matches/edit/:id" element={<EditMatch />} />
//         </Route>

//         {/* Player-only routes */}
//         <Route element={<RoleRoute allowedRoles={["player"]} />}>
//           <Route path="/player/profile" element={<div>Player Profile</div>} />
//         </Route>
//       </Route>

//       {/* Fallback */}
//       <Route path="*" element={<Navigate to="/dashboard" replace />} />
//     </Routes>
//   );
// }

// export default AppRoutes;



import { Navigate, Route, Routes } from "react-router-dom";

import Login from "../features/auth/pages/Login";
import Register from "../features/auth/pages/Register";
import Dashboard from "../features/dashboard/pages/Dashboard";

import ProtectedRoute from "./ProtectedRoute";
import RoleRoute from "./RoleRoute";

import AdminDashboard from "../features/admin/pages/AdminDashboard";

import Teams from "../features/team/pages/Teams";
import TeamDetails from "../features/team/pages/TeamDetails";
import CreateTeam from "../features/team/pages/CreateTeam";
import EditTeam from "../features/team/pages/EditTeam";

import Players from "../features/player/pages/Players";
import PlayerDetails from "../features/player/pages/PlayerDetails";
import CreatePlayer from "../features/player/pages/CreatePlayer";
import EditPlayer from "../features/player/pages/EditPlayer";

import CreateMatch from "../features/match/pages/CreateMatch";
import Matches from "../features/match/pages/Matches";
import MatchDetails from "../features/match/pages/MatchDetails";
import EditMatch from "../features/match/pages/EditMatch";

import CreateInvitation from "../features/invitation/pages/CreateInvitation";
import AcceptInvitation from "../features/invitation/pages/AcceptInvitation";

function AppRoutes() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/accept-invitation" element={<AcceptInvitation />} />

      {/* Public dashboard */}
      <Route path="/dashboard" element={<Dashboard />} />

      {/* Public viewing routes */}
      <Route path="/teams" element={<Teams />} />
      <Route path="/teams/:id" element={<TeamDetails />} />

      <Route path="/players" element={<Players />} />
      <Route path="/players/:id" element={<PlayerDetails />} />

      <Route path="/matches" element={<Matches />} />
      <Route path="/matches/:id" element={<MatchDetails />} />

      {/* Authenticated routes */}
      <Route element={<ProtectedRoute />}>
        
        {/* Owner-only routes */}
        <Route element={<RoleRoute allowedRoles={["owner"]} />}>
          <Route path="/owner/profile" element={<div>Owner Profile</div>} />
          <Route path="/owner/my-team" element={<div>My Team</div>} />
        </Route>

        {/* Player-only routes */}
        <Route element={<RoleRoute allowedRoles={["player"]} />}>
          <Route path="/player/profile" element={<div>Player Profile</div>} />
        </Route>

        {/* Admin-only routes */}
        <Route element={<RoleRoute allowedRoles={["admin"]} />}>
          <Route path="/admin" element={<AdminDashboard />} />

          <Route
            path="/admin/invitations/create"
            element={<CreateInvitation />}
          />

          <Route path="/teams/create" element={<CreateTeam />} />
          <Route path="/teams/edit/:id" element={<EditTeam />} />

          <Route path="/players/create" element={<CreatePlayer />} />
          <Route path="/players/edit/:id" element={<EditPlayer />} />

          <Route path="/matches/create" element={<CreateMatch />} />
          <Route path="/matches/edit/:id" element={<EditMatch />} />
        </Route>

      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default AppRoutes;
