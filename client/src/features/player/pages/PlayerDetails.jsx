import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getPlayerById } from "../player.service";
import "../Player.css";

function PlayerDetails() {
  const { id } = useParams();

  const [player, setPlayer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPlayer = async () => {
      try {
        const response = await getPlayerById(id);
        setPlayer(response.data);
      } catch (error) {
        setError(error.message || "Failed to fetch player");
      } finally {
        setLoading(false);
      }
    };

    fetchPlayer();
  }, [id]);

  if (loading) return <p>Loading player details...</p>;
  if (error) return <p>{error}</p>;
  if (!player) return <p>Player not found.</p>;

  return (
    <div className="player-details-page">
      <Link to="/players">← Back to Players</Link>

      <div className="player-details-card">
        <img
          src={player.photo || "/default-player.png"}
          alt={player.name}
        />

        <h1>{player.name}</h1>
        <p>Role: {player.role}</p>
        <p>Age: {player.age}</p>
        <p>Nationality: {player.nationality}</p>
        <p>Team: {player.team?.name || "Not assigned"}</p>
        <div className="player-stats">
          <div>
            <span className="stat-number">{player.runs || 0}</span>
            <span className="stat-label">Total Runs</span>
          </div>

          <div>
            <span className="stat-number">{player.wickets || 0}</span>
            <span className="stat-label">Total Wickets</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PlayerDetails;