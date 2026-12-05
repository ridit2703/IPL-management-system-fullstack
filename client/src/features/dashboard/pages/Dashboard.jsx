// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// import useAuth from "../../../hooks/useAuth";
// import { logoutUser } from "../../auth/auth.service";

// function Dashboard() {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();
//   const [error, setError] = useState("");

//   async function handleLogout() {
//     setError("");

//     try {
//       await logoutUser();
//       logout();
//       navigate("/login", { replace: true });
//     } catch (err) {
//       setError(err.message || "Logout failed. Please try again.");
//     }
//   }

//   return (
//     <main style={{ padding: "24px" }}>
//       <h1>IPL Management System</h1>

//       <p>Welcome, {user?.name || "User"}!</p>
//       <p>Your role: {user?.role || "Unknown"}</p>

//       {error && <p role="alert">{error}</p>}

//       <button onClick={handleLogout}>Logout</button>
//     </main>
//   );
// }

// export default Dashboard;

import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import useAuth from "../../../hooks/useAuth";
import { logoutUser } from "../../auth/auth.service";
import "./Dashboard.css";

const API_URL = import.meta.env.VITE_API_BASE_URL;

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [matches, setMatches] = useState([]);
  const [teams, setTeams] = useState([]);
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const isLoggedIn = Boolean(user);
  const isAdmin = user?.role === "admin";
  const isOwner = user?.role === "owner";
  const isPlayer = user?.role === "player";

  useEffect(() => {
    async function fetchDashboardData() {
      setLoading(true);
      setError("");

      try {
        const endpoints = [
          `${API_URL}/matches`,
          `${API_URL}/teams`,
          `${API_URL}/players`,
        ];

        const responses = await Promise.all(
          endpoints.map((url) =>
            fetch(url, { credentials: "include" })
          )
        );

        const data = await Promise.all(
          responses.map(async (response) => {
            if (!response.ok) {
              throw new Error("Unable to load dashboard information.");
            }
            return response.json();
          })
        );

        const extractList = (result) => {
          const value = result?.data?.data ?? result?.data ?? result;
          return Array.isArray(value) ? value : [];
        };

        setMatches(extractList(data[0]));
        setTeams(extractList(data[1]));
        setPlayers(extractList(data[2]));
      } catch (err) {
        setError(err.message || "Could not load dashboard data.");
      } finally {
        setLoading(false);
      }
    }

    fetchDashboardData();
  }, []);

  async function handleLogout() {
    try {
      await logoutUser();
      logout();
      navigate("/login", { replace: true });
    } catch (err) {
      setError(err.message || "Logout failed. Please try again.");
    }
  }

  const getMatchDate = (match) =>
    new Date(match.date || match.matchDate || match.startTime);

  const todayMatches = matches.filter((match) => {
    const date = getMatchDate(match);

    return (
      !Number.isNaN(date.getTime()) &&
      date.toDateString() === new Date().toDateString()
    );
  });

  const upcomingMatches = matches
    .filter((match) => {
      const date = getMatchDate(match);
      return !Number.isNaN(date.getTime()) && date > new Date();
    })
    .sort((a, b) => getMatchDate(a) - getMatchDate(b))
    .slice(0, 5);

  const formatDate = (match) => {
    const date = getMatchDate(match);

    return Number.isNaN(date.getTime())
      ? "Date not available"
      : date.toLocaleString();
  };

  const getTeamName = (team) =>
    typeof team === "object" ? team?.name : team;

  const getMatchTeams = (match) => {
    const team1 = match.team1 || match.homeTeam || match.teamA;
    const team2 = match.team2 || match.awayTeam || match.teamB;

    return `${getTeamName(team1) || "Team 1"} vs ${
      getTeamName(team2) || "Team 2"
    }`;
  };

  return (
    <div className="dashboard-page">
      {/* Navigation */}
      <header className="dashboard-header">
        <nav className="dashboard-nav">
          <Link to="/dashboard" className="dashboard-brand">
            IPL<span> Manager</span>
          </Link>

          <div className="dashboard-nav-links">
            <Link to="/dashboard">Home</Link>
            <Link to="/matches">Matches</Link>
            <Link to="/teams">Teams</Link>
            <Link to="/players">Players</Link>

            {isLoggedIn ? (
              <>
                {isAdmin && <Link to="/admin">Admin Panel</Link>}

                {isOwner && (
                  <Link to="/owner/my-team">My Team</Link>
                )}

                {isPlayer && (
                  <Link to="/player/profile">My Profile</Link>
                )}

                <span className="dashboard-user">
                  Hi, {user?.name}
                </span>

                <button
                  onClick={handleLogout}
                  className="dashboard-button dashboard-logout"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="dashboard-button dashboard-login"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="dashboard-button dashboard-register"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </nav>
      </header>

      <main className="dashboard-main">
        {/* Hero */}
        <section className="dashboard-hero">
          <p className="dashboard-eyebrow">
            Indian Premier League
          </p>

          <h1>Welcome to IPL Management System</h1>

          <p>
            Follow matches, explore teams, discover players and
            track performances — all in one place.
          </p>

          {!isLoggedIn && (
            <Link to="/login" className="dashboard-hero-cta">
              Login to Explore More
            </Link>
          )}

          {isLoggedIn && (
            <p className="dashboard-welcome-back">
              Welcome back, <strong>{user.name}</strong>!
              Your role: {user.role}
            </p>
          )}
        </section>

        {/* Error */}
        {error && (
          <p className="dashboard-error" role="alert">
            {error}
          </p>
        )}

        {/* Loading */}
        {loading ? (
          <p className="dashboard-loading">
            Loading IPL dashboard...
          </p>
        ) : (
          <>
            {/* Statistics */}
            <section className="dashboard-stats">
              {[
                {
                  label: "Today's Matches",
                  value: todayMatches.length,
                },
                {
                  label: "Upcoming Matches",
                  value: upcomingMatches.length,
                },
                {
                  label: "Teams",
                  value: teams.length,
                },
                {
                  label: "Players",
                  value: players.length,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="dashboard-stat-card"
                >
                  <p>{item.label}</p>
                  <h2>{item.value}</h2>
                </div>
              ))}
            </section>

            {/* Today's Matches */}
            <section className="dashboard-section">
              <div className="dashboard-section-heading">
                <h2>Today's Matches</h2>
                <Link to="/matches">All Matches →</Link>
              </div>

              {todayMatches.length === 0 ? (
                <div className="dashboard-empty">
                  No matches scheduled for today.
                </div>
              ) : (
                <div className="dashboard-match-grid">
                  {todayMatches.map((match) => (
                    <Link
                      key={match._id || match.id}
                      to={`/matches/${match._id || match.id}`}
                      className="dashboard-match-card"
                    >
                      <p className="dashboard-match-date">
                        {formatDate(match)}
                      </p>

                      <h3>{getMatchTeams(match)}</h3>

                      <p className="dashboard-match-status">
                        {match.status || "Match scheduled"}
                      </p>
                    </Link>
                  ))}
                </div>
              )}
            </section>

            {/* Upcoming Matches */}
            <section className="dashboard-section">
              <div className="dashboard-section-heading">
                <h2>Upcoming Matches</h2>
                <Link to="/matches">View Schedule →</Link>
              </div>

              {upcomingMatches.length === 0 ? (
                <div className="dashboard-empty">
                  No upcoming matches available.
                </div>
              ) : (
                <div className="dashboard-upcoming-list">
                  {upcomingMatches.map((match) => (
                    <Link
                      key={match._id || match.id}
                      to={`/matches/${match._id || match.id}`}
                      className="dashboard-upcoming-card"
                    >
                      <span>{getMatchTeams(match)}</span>

                      <span className="dashboard-upcoming-date">
                        {formatDate(match)}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </section>

            {/* Teams and Players */}
            <section className="dashboard-explore-grid">
              <div className="dashboard-explore-card">
                <h2>Explore Teams</h2>

                <p>
                  Discover team details, owners, logos and performance.
                </p>

                <Link to="/teams" className="dashboard-explore-link">
                  Explore {teams.length} Teams →
                </Link>
              </div>

              <div className="dashboard-explore-card">
                <h2>Explore Players</h2>

                <p>
                  Discover player profiles, batting and bowling statistics.
                </p>

                <Link to="/players" className="dashboard-explore-link">
                  Explore {players.length} Players →
                </Link>
              </div>
            </section>

            {/* Logged-in Features */}
            {isLoggedIn && (
              <section className="dashboard-role-card">
                <h2>Your Dashboard Features</h2>

                <p>
                  You are logged in as {user.role}.
                  Access your available features.
                </p>

                <div className="dashboard-role-actions">
                  {isAdmin && (
                    <Link to="/admin">
                      Admin Dashboard
                    </Link>
                  )}

                  {isOwner && (
                    <>
                      <Link to="/owner/profile">
                        Owner Profile
                      </Link>

                      <Link to="/owner/my-team">
                        My Team
                      </Link>
                    </>
                  )}

                  {isPlayer && (
                    <Link to="/player/profile">
                      Player Profile
                    </Link>
                  )}
                </div>
              </section>
            )}
          </>
        )}
      </main>

      <footer className="dashboard-footer">
        IPL Management System © {new Date().getFullYear()}
      </footer>
    </div>
  );
}

export default Dashboard;
