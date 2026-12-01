
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { getMatchById } from "../match.service";
import useAuth from "../../../hooks/useAuth";

import "../Match.css";

function MatchDetails() {
  const { id } = useParams();
  const { user } = useAuth();

  const [match, setMatch] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const isAdmin = user?.role === "admin";

  useEffect(() => {
    const fetchMatch = async () => {
      try {
        setLoading(true);

        const response = await getMatchById(id);

        setMatch(response.data);
      } catch (err) {
        setError(err.message || "Failed to fetch match details");
      } finally {
        setLoading(false);
      }
    };

    fetchMatch();
  }, [id]);

  if (loading) {
    return <p className="match-message">Loading match details...</p>;
  }

  if (error) {
    return <p className="match-error">{error}</p>;
  }

  if (!match) {
    return <p className="match-message">Match not found.</p>;
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleString("en-IN", {
      dateStyle: "full",
      timeStyle: "short",
    });
  };

  const renderTeam = (team, score) => (
    <div className="match-detail-team">
      {team?.logo && (
        <img src={team.logo} alt={team.name} />
      )}

      <h2>{team?.name || "Unknown Team"}</h2>

      <p className="team-short-name">{team?.shortName}</p>

      <div className="team-score">
        {score?.runs ?? 0}/{score?.wickets ?? 0}
      </div>

      <p>Overs: {score?.overs ?? 0}</p>
    </div>
  );

  return (
    <div className="match-details-page">
      <div className="match-details-header">
        <Link to="/matches">← Back to Matches</Link>

        {isAdmin && (
          <Link
            to={`/matches/edit/${match._id}`}
            className="match-edit-btn"
          >
            Edit Match
          </Link>
        )}
      </div>

      <div className="match-details-card">
        <span className={`match-status ${match.status}`}>
          {match.status}
        </span>

        <h1>IPL Match Details</h1>

        <p className="match-detail-date">
          {formatDate(match.matchDate)}
        </p>

        <p className="match-detail-venue">
          <strong>Venue:</strong> {match.venue}
        </p>

        <div className="match-detail-teams">
          {renderTeam(match.team1, match.team1Score)}

          <span className="match-vs">VS</span>

          {renderTeam(match.team2, match.team2Score)}
        </div>

        {match.tossWinner && (
          <div className="match-info-section">
            <h3>Toss Information</h3>

            <p>
              {match.tossWinner.name} won the toss and chose to{" "}
              {match.tossDecision || "make a decision"}.
            </p>
          </div>
        )}

        {match.status === "completed" && (
          <div className="match-info-section">
            <h3>Match Result</h3>

            <p>
              {match.resultSummary ||
                `${match.winner?.name || "Winner not available"} won the match.`}
            </p>
          </div>
        )}

        {match.status === "live" && (
          <div className="match-info-section">
            <h3>Live Match</h3>
            <p>This match is currently in progress.</p>
          </div>
        )}

        {match.status === "scheduled" && (
          <div className="match-info-section">
            <h3>Upcoming Match</h3>
            <p>This match has not started yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default MatchDetails;
