
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import useAuth from "../../../hooks/useAuth";

import {
  getAllMatches,
  deleteMatch,
} from "../match.service";

import MatchCard from "../components/MatchCard";
import "../Match.css";

function Matches() {
  const { user } = useAuth();

  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const isAdmin = user?.role === "admin";

  const fetchMatches = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllMatches();

      setMatches(response.data || []);
    } catch (err) {
      setError(err.message || "Failed to fetch matches");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMatches();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this match?"
    );

    if (!confirmed) return;

    try {
      await deleteMatch(id);

      setMatches((previous) =>
        previous.filter((match) => match._id !== id)
      );
    } catch (err) {
      alert(err.message || "Failed to delete match");
    }
  };

  if (loading) return <p className="match-message">Loading matches...</p>;

  return (
    <div className="matches-page">
      <div className="matches-heading">
        <div>
          <h1>IPL Matches</h1>
          <p>View all scheduled, live and completed matches.</p>
        </div>

        {isAdmin && (
          <Link to="/matches/create" className="match-create-btn">
            + Create Match
          </Link>
        )}
      </div>

      {error && <p className="match-error">{error}</p>}

      {!error && matches.length === 0 && (
        <p className="match-message">No matches available yet.</p>
      )}

      <div className="matches-grid">
        {matches.map((match) => (
          <MatchCard
            key={match._id}
            match={match}
            isAdmin={isAdmin}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}

export default Matches;
