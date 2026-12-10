
// import { useEffect, useState } from "react";
// import { Link, useNavigate, useParams } from "react-router-dom";

// import PlayerForm from "../components/PlayerForm";
// import {
//   getPlayerById,
//   updatePlayer,
// } from "../player.service";
// import "../Player.css";



// function EditPlayer() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [player, setPlayer] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchPlayer = async () => {
//       try {
//         setLoading(true);
//         setError("");

//         const response = await getPlayerById(id);

//         const playerData =
//           response.data?.data ??
//           response.data ??
//           response;

//         setPlayer(playerData);
//       } catch (error) {
//         setError(error.message || "Failed to load player");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchPlayer();
//   }, [id]);

//   const handleUpdatePlayer = async (formData) => {
//     try {
//       setSaving(true);
//       setError("");

//       await updatePlayer(id, formData);

//       navigate(`/players/${id}`);
//     } catch (error) {
//       setError(error.message || "Failed to update player");
//     } finally {
//       setSaving(false);
//     }
//   };

//   if (loading) {
//     return <p>Loading player details...</p>;
//   }

//   if (!player) {
//     return (
//       <div className="player-form-page">
//         <p className="player-error">
//           {error || "Player not found"}
//         </p>
//         <Link to="/players">Back to Players</Link>
//       </div>
//     );
//   }

//   return (
//     <div className="player-form-page">
//       <div className="player-form-header">
//         <h1>Edit Player</h1>
//         <Link to={`/players/${id}`}>Back to Profile</Link>
//       </div>

//       {error && <p className="player-error">{error}</p>}

//       <PlayerForm
//         initialData={player}
//         onSubmit={handleUpdatePlayer}
//         submitText={saving ? "Updating..." : "Update Player"}
//       />
//     </div>
//   );
// }

// export default EditPlayer;



import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import PlayerForm from "../components/PlayerForm";
import {
  getPlayerById,
  updatePlayer,
} from "../player.service";

import "../Player.css";

function EditPlayer() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [player, setPlayer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPlayer = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getPlayerById(id);

        setPlayer(response.data);
      } catch (error) {
        setError(error.message || "Failed to load player");
      } finally {
        setLoading(false);
      }
    };

    fetchPlayer();
  }, [id]);

  const handleUpdatePlayer = async (formData) => {
    try {
      setSaving(true);
      setError("");

      await updatePlayer(id, formData);

      navigate(`/players/${id}`);
    } catch (error) {
      setError(error.message || "Failed to update player");
      throw error;
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <p>Loading player details...</p>;
  }

  if (!player) {
    return (
      <div className="player-form-page">
        <p className="player-error">
          {error || "Player not found"}
        </p>
        <Link to="/players">Back to Players</Link>
      </div>
    );
  }

  return (
    <div className="player-form-page">
      <div className="player-form-header">
        <h1>Edit Player</h1>
        <Link to={`/players/${id}`}>Back to Profile</Link>
      </div>

      {error && <p className="player-error">{error}</p>}

      <PlayerForm
        initialData={player}
        onSubmit={handleUpdatePlayer}
        submitLabel="Update Player"
        loading={saving}
      />
    </div>
  );
}

export default EditPlayer;
