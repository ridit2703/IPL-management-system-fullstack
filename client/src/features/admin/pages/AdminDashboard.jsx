
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { apiRequest } from "../../../lib/api-client";
import useAuth from "../../../hooks/useAuth";

import "./AdminDashboard.css";

function AdminDashboard() {
  const { user } = useAuth();

  const [teams, setTeams] = useState([]);
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError("");

        const [teamResponse, playerResponse] = await Promise.all([
          apiRequest("/teams"),
          apiRequest("/players")
        ]);

        setTeams(teamResponse.data || []);
        setPlayers(playerResponse.data || []);
      } catch (err) {
        setError(err.message || "Unable to load dashboard data");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const activePlayers = players.filter(
    (player) => player.isActive
  ).length;

  const inactivePlayers = players.length - activePlayers;

  const stats = [
    {
      title: "Total Teams",
      value: teams.length,
      icon: "🏏"
    },
    {
      title: "Total Players",
      value: players.length,
      icon: "👥"
    },
    {
      title: "Active Players",
      value: activePlayers,
      icon: "✅"
    },
    {
      title: "Inactive Players",
      value: inactivePlayers,
      icon: "⏸️"
    }
  ];

  if (loading) {
    return <div className="admin-loading">Loading dashboard...</div>;
  }

  return (
    <div className="admin-dashboard">
      <div className="admin-welcome">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Welcome back, {user?.name || "Admin"}!</p>
          <span>Manage your IPL Management System.</span>
        </div>
      </div>

      {error && (
        <div className="admin-error">
          {error}
        </div>
      )}

      <section className="admin-stats">
        {stats.map((stat) => (
          <div className="admin-stat-card" key={stat.title}>
            <div className="stat-icon">{stat.icon}</div>

            <div>
              <h3>{stat.value}</h3>
              <p>{stat.title}</p>
            </div>
          </div>
        ))}
      </section>

      {/* <section className="admin-management">
        <h2>Management</h2>

        <div className="management-grid">
          <div className="management-card">
            <h3>Team Management</h3>
            <p>View, create, update and manage IPL teams.</p>

            <div className="management-actions">
              <Link to="/teams">View Teams</Link>
              <Link to="/teams/create">Add Team</Link>
            </div>
          </div>

          <div className="management-card">
            <h3>Player Management</h3>
            <p>Manage players, profiles and performance statistics.</p>

            <div className="management-actions">
              <Link to="/players">View Players</Link>
              <Link to="/players/create">Add Player</Link>
            </div>
          </div>
        </div>
      </section> */}


      <section className="admin-management">
  <h2>Management</h2>

  <div className="management-grid">
    <div className="management-card">
      <h3>Team Management</h3>
      <p>View, create, update and manage IPL teams.</p>

      <div className="management-actions">
        <Link to="/teams">View Teams</Link>
        <Link to="/teams/create">Add Team</Link>
      </div>
    </div>

    <div className="management-card">
      <h3>Player Management</h3>
      <p>Manage players, profiles and performance statistics.</p>

      <div className="management-actions">
        <Link to="/players">View Players</Link>
        <Link to="/players/create">Add Player</Link>
      </div>
    </div>

    <div className="management-card">
      <h3>Invitation Management</h3>
      <p>
        Invite owners, players, and administrators to join the IPL system.
      </p>

      <div className="management-actions">
        <Link to="/admin/invitations/create">
          Create Invitation
        </Link>
      </div>
    </div>
  </div>
</section>





      <section className="admin-recent">
        <h2>Recently Added Players</h2>

        {players.length === 0 ? (
          <p>No players available.</p>
        ) : (
          <div className="recent-player-list">
            {[...players]
              .sort(
                (a, b) =>
                  new Date(b.createdAt || 0) -
                  new Date(a.createdAt || 0)
              )
              .slice(0, 5)
              .map((player) => (
                <div className="recent-player" key={player._id}>
                  <div>
                    <strong>{player.name}</strong>
                    <p>
                      {player.role} · {player.team?.name || "No team"}
                    </p>
                  </div>

                  <Link to={`/players/${player._id}`}>
                    View
                  </Link>
                </div>
              ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default AdminDashboard;
