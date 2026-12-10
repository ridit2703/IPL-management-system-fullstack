
// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "../Team.css";
// import {
//   getAllTeams,
//   deleteTeam,
// } from "../team.service";

// import TeamCard from "../components/TeamCard";
// import useAuth from "../../../hooks/useAuth";

// function Teams() {
//   const [teams, setTeams] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [deletingId, setDeletingId] = useState(null);

//   const navigate = useNavigate();
//   const { user } = useAuth();

//   const isAdmin = user?.role === "admin";

//   useEffect(() => {
//     async function fetchTeams() {
//       try {
//         setError("");

//         // const data = await getAllTeams();

//         // if (!Array.isArray(data)) {
//         //   throw new Error("Invalid teams response from server");
//         // }

//         // setTeams(data);

//         const response = await getAllTeams();

//         console.log("Teams response:", response);

//         const teamsData = response.data;

//         if (!Array.isArray(teamsData)) {
//           throw new Error("Invalid teams response from server");
//         }

//         setTeams(teamsData);
//       } catch (error) {
//         setError(error.message || "Failed to fetch teams");
//       } finally {
//         setLoading(false);
//       }
//     }

//     fetchTeams();
//   }, []);

//   const handleDelete = async (id) => {
//     const confirmed = window.confirm(
//       "Are you sure you want to delete this team?"
//     );

//     if (!confirmed) return;

//     try {
//       setDeletingId(id);
//       await deleteTeam(id);

//       setTeams((prevTeams) =>
//         prevTeams.filter((team) => team._id !== id)
//       );
//     } catch (error) {
//       setError(error.message || "Failed to delete team");
//     } finally {
//       setDeletingId(null);
//     }
//   };

//   if (loading) return <p>Loading teams...</p>;





//   return (
//     <div className="teams-page">
//       <div className="teams-header">
//         <div>
//           <h1>IPL Teams</h1>
//           <p>Explore all IPL franchises</p>
//         </div>

//         {isAdmin && (
//           <button
//             className="primary-btn"
//             onClick={() => navigate("/teams/create")}
//           >
//             + Create Team
//           </button>
//         )}
//       </div>

//       {error && <p className="form-error">{error}</p>}

//       {teams.length === 0 ? (
//         <p>No teams available.</p>
//       ) : (
//         <div className="teams-grid">
//           {teams.map((team) => (
//             <TeamCard
//               key={team._id}
//               team={team}
//               isAdmin={isAdmin}
//               onDelete={handleDelete}
//             />
//           ))}
//         </div>
//       )}

//       {deletingId && <p>Deleting team...</p>}
//     </div>
//   );
// }

// export default Teams;


import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Team.css";
import { getAllTeams, deleteTeam } from "../team.service";
import TeamCard from "../components/TeamCard";
import useAuth from "../../../hooks/useAuth";

function Teams() {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";

  useEffect(() => {
    async function fetchTeams() {
      try {
        setError("");
        const response = await getAllTeams();
        const teamsData = response.data;

        if (!Array.isArray(teamsData)) {
          throw new Error("Invalid teams response from server");
        }

        setTeams(teamsData);
      } catch (error) {
        setError(error.message || "Failed to fetch teams");
      } finally {
        setLoading(false);
      }
    }

    fetchTeams();
  }, []);

  const filteredTeams = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return teams;

    return teams.filter((team) =>
      `${team.name} ${team.shortName}`.toLowerCase().includes(query)
    );
  }, [teams, search]);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this team?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);
      setError("");
      await deleteTeam(id);

      setTeams((prev) => prev.filter((team) => team._id !== id));
    } catch (error) {
      setError(error.message || "Failed to delete team");
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <div className="teams-loading">
        <div className="teams-spinner" />
        <p>Loading IPL teams...</p>
      </div>
    );
  }

  return (
    <main className="teams-page">
      <section className="teams-hero">
        <div className="teams-hero-content">
          <span className="teams-eyebrow">THE INDIAN PREMIER LEAGUE</span>
          <h1>Meet the <span>Teams.</span></h1>
          <p>
            Explore the franchises, discover their identity, and follow
            every team in the tournament.
          </p>

          <div className="teams-hero-stats">
            <div>
              <strong>{teams.length.toString().padStart(2, "0")}</strong>
              <span>Registered Teams</span>
            </div>
            <div className="hero-stat-divider" />
            <div>
              <strong>IPL</strong>
              <span>Team Directory</span>
            </div>
          </div>
        </div>

        <div className="teams-hero-decoration" aria-hidden="true">
          <span>IPL</span>
          <div className="hero-circle hero-circle-one" />
          <div className="hero-circle hero-circle-two" />
        </div>
      </section>

      <section className="teams-content">
        <div className="teams-section-heading">
          <div>
            <span className="section-kicker">FRANCHISE DIRECTORY</span>
            <h2>All Teams</h2>
            <p>Find your favourite IPL franchise.</p>
          </div>

          {isAdmin && (
            <button
              className="create-team-btn"
              onClick={() => navigate("/teams/create")}
            >
              <span>+</span> Create Team
            </button>
          )}
        </div>

        <div className="teams-toolbar">
          <div className="teams-search">
            <span className="search-icon">⌕</span>
            <input
              type="search"
              placeholder="Search by team name or short name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search teams"
            />
            {search && (
              <button
                className="clear-search"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>

          <span className="teams-result-count">
            Showing <strong>{filteredTeams.length}</strong> of {teams.length}
          </span>
        </div>

        {error && <div className="teams-error">{error}</div>}

        {filteredTeams.length === 0 ? (
          <div className="teams-empty">
            <div className="empty-icon">🏏</div>
            <h3>{search ? "No teams found" : "No teams available yet"}</h3>
            <p>
              {search
                ? "Try searching with another team name or short name."
                : "Teams will appear here once they have been added."}
            </p>
            {search && (
              <button onClick={() => setSearch("")}>Clear search</button>
            )}
          </div>
        ) : (
          <div className="teams-grid">
            {filteredTeams.map((team) => (
              // <TeamCard
              //   key={team._id}
              //   team={team}
              //   isAdmin={isAdmin}
              //   onDelete={handleDelete}
              //   isDeleting={deletingId === team._id}
              // />
            <TeamCard
  key={team._id}
  team={team}
  isAdmin={isAdmin}
  isLoggedIn={!!user}
  onDelete={handleDelete}
  isDeleting={deletingId === team._id}
/>


            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Teams;
