
// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";

// import PlayerForm from "../components/PlayerForm";
// import { createPlayer } from "../player.service";
// import "../Player.css";

// function CreatePlayer() {
//   const navigate = useNavigate();

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleCreatePlayer = async (formData) => {
//     try {
//       setLoading(true);
//       setError("");

//       await createPlayer(formData);

//       navigate("/players");
//     } catch (error) {
//       setError(error.message || "Failed to create player");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="player-form-page">
//       <div className="player-form-header">
//         <h1>Create New Player</h1>
//         <Link to="/players">Back to Players</Link>
//       </div>

//       {error && <p className="player-error">{error}</p>}

//       <PlayerForm
//         onSubmit={handleCreatePlayer}
//         submitText={loading ? "Creating..." : "Create Player"}
//       />
//     </div>
//   );
// }

// export default CreatePlayer;



import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import PlayerForm from "../components/PlayerForm";
import { createPlayer } from "../player.service";
import "../Player.css";

function CreatePlayer() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCreatePlayer = async (formData) => {
    try {
      setLoading(true);
      setError("");

      await createPlayer(formData);

      navigate("/players");
    } catch (error) {
      setError(error.message || "Failed to create player");
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="player-form-page">
      <div className="player-form-header">
        <h1>Create New Player</h1>
        <Link to="/players">Back to Players</Link>
      </div>

      {error && <p className="player-error">{error}</p>}

      <PlayerForm
        onSubmit={handleCreatePlayer}
        submitLabel="Create Player"
        loading={loading}
      />
    </div>
  );
}

export default CreatePlayer;
