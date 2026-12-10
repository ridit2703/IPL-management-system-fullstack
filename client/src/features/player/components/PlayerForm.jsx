
// import { useEffect, useState } from "react";
// import { getAllTeams } from "../../team/team.service";
// import "../Player.css"
// function PlayerForm({
//   initialData = {},
//   onSubmit,
//   submitLabel = "Save Player",
//   loading = false,
// }) {
//   const [teams, setTeams] = useState([]);
//   const [teamsLoading, setTeamsLoading] = useState(true);
//   const [error, setError] = useState("");

//   const [formData, setFormData] = useState({
//     name: initialData.name || "",
//     age: initialData.age || "",
//     role: initialData.role || "Batsman",
//     nationality: initialData.nationality || "",
//     team: initialData.team?._id || initialData.team || "",
//     photo: initialData.photo || "",
//     runs: initialData.runs ?? 0,
//     wickets: initialData.wickets ?? 0,
//     isActive: initialData.isActive ?? true,
//   });

//   useEffect(() => {
//     const fetchTeams = async () => {
//       try {
//         const response = await getAllTeams();

//         // Adjust this if your API response has a different structure.
//         const teamList = response?.data?.data || [];
//         setTeams(teamList);
//       } catch (err) {
//         console.error("Failed to fetch teams:", err);
//         setError("Unable to load teams. Please try again.");
//       } finally {
//         setTeamsLoading(false);
//       }
//     };

//     fetchTeams();
//   }, []);

//   const handleChange = (event) => {
//     const { name, value, type, checked } = event.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: type === "checkbox" ? checked : value,
//     }));
//   };

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     setError("");

//     if (!formData.team) {
//       setError("Please select a team.");
//       return;
//     }

//     try {
//       await onSubmit({
//         ...formData,
//         age: Number(formData.age),
//         runs: Number(formData.runs),
//         wickets: Number(formData.wickets),
//       });
//     } catch (err) {
//       setError(err?.message || "Something went wrong.");
//     }
//   };

//   return (
//     <form className="player-form" onSubmit={handleSubmit}>
//       {error && <p className="form-error">{error}</p>}

//       <div className="form-group">
//         <label htmlFor="name">Player Name</label>
//         <input
//           id="name"
//           name="name"
//           type="text"
//           value={formData.name}
//           onChange={handleChange}
//           placeholder="Enter player name"
//           required
//         />
//       </div>

//       <div className="form-group">
//         <label htmlFor="age">Age</label>
//         <input
//           id="age"
//           name="age"
//           type="number"
//           min="16"
//           max="50"
//           value={formData.age}
//           onChange={handleChange}
//           placeholder="Enter age"
//           required
//         />
//       </div>

//       <div className="form-group">
//         <label htmlFor="role">Player Role</label>
//         <select
//           id="role"
//           name="role"
//           value={formData.role}
//           onChange={handleChange}
//           required
//         >
//           <option value="Batsman">Batsman</option>
//           <option value="Bowler">Bowler</option>
//           <option value="All-Rounder">All-Rounder</option>
//           <option value="Wicket-Keeper">Wicket-Keeper</option>
//         </select>
//       </div>

//       <div className="form-group">
//         <label htmlFor="nationality">Nationality</label>
//         <input
//           id="nationality"
//           name="nationality"
//           type="text"
//           value={formData.nationality}
//           onChange={handleChange}
//           placeholder="Enter nationality"
//           required
//         />
//       </div>

//       <div className="form-group">
//         <label htmlFor="team">Team</label>
//         <select
//           id="team"
//           name="team"
//           value={formData.team}
//           onChange={handleChange}
//           disabled={teamsLoading}
//           required
//         >
//           <option value="">
//             {teamsLoading ? "Loading teams..." : "Select a team"}
//           </option>

//           {teams.map((team) => (
//             <option key={team._id} value={team._id}>
//               {team.name} ({team.shortName})
//             </option>
//           ))}
//         </select>
//       </div>

//       <div className="form-group">
//         <label htmlFor="photo">Player Photo URL</label>
//         <input
//           id="photo"
//           name="photo"
//           type="url"
//           value={formData.photo}
//           onChange={handleChange}
//           placeholder="Enter photo URL"
//         />
//       </div>

//       <div className="form-group">
//         <label htmlFor="runs">Runs</label>
//         <input
//           id="runs"
//           name="runs"
//           type="number"
//           min="0"
//           value={formData.runs}
//           onChange={handleChange}
//         />
//       </div>

//       <div className="form-group">
//         <label htmlFor="wickets">Wickets</label>
//         <input
//           id="wickets"
//           name="wickets"
//           type="number"
//           min="0"
//           value={formData.wickets}
//           onChange={handleChange}
//         />
//       </div>

//       <div className="form-group checkbox-group">
//         <label htmlFor="isActive">Active Player</label>
//         <input
//           id="isActive"
//           name="isActive"
//           type="checkbox"
//           checked={formData.isActive}
//           onChange={handleChange}
//         />
//       </div>

//       <button type="submit" disabled={loading || teamsLoading}>
//         {loading ? "Saving..." : submitLabel}
//       </button>
//     </form>
//   );
// }

// export default PlayerForm;


import { useEffect, useState } from "react";
import { getAllTeams } from "../../team/team.service";
import "../Player.css";

// Keep the default object stable between renders.
const EMPTY_PLAYER = {};

function PlayerForm({
  initialData = EMPTY_PLAYER,
  onSubmit,
  submitLabel = "Save Player",
  loading = false,
}) {
  const [teams, setTeams] = useState([]);
  const [teamsLoading, setTeamsLoading] = useState(true);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    role: "Batsman",
    nationality: "",
    team: "",
    photo: "",
    runs: 0,
    wickets: 0,
    isActive: true,
  });

  // Load teams for the dropdown.
  useEffect(() => {
    const fetchTeams = async () => {
      try {
        const response = await getAllTeams();

        // apiRequest returns the response envelope directly.
        setTeams(response?.data || []);
      } catch (err) {
        console.error("Failed to fetch teams:", err);
        setError(err.message || "Unable to load teams.");
      } finally {
        setTeamsLoading(false);
      }
    };

    fetchTeams();
  }, []);

  // Sync form fields when player data arrives in edit mode.
  useEffect(() => {
    setFormData({
      name: initialData.name ?? "",
      age: initialData.age ?? "",
      role: initialData.role ?? "Batsman",
      nationality: initialData.nationality ?? "",
      team: initialData.team?._id ?? initialData.team ?? "",
      photo: initialData.photo ?? "",
      runs: initialData.runs ?? 0,
      wickets: initialData.wickets ?? 0,
      isActive: initialData.isActive ?? true,
    });
  }, [initialData]);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!formData.team) {
      setError("Please select a team.");
      return;
    }

    try {
      await onSubmit({
        ...formData,
        age: Number(formData.age),
        runs: Number(formData.runs),
        wickets: Number(formData.wickets),
      });
    } catch (err) {
      setError(err.message || "Something went wrong.");
    }
  };

  return (
    <form className="player-form" onSubmit={handleSubmit}>
      {error && <p className="form-error">{error}</p>}

      <div className="form-group">
        <label htmlFor="name">Player Name</label>
        <input
          id="name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter player name"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="age">Age</label>
        <input
          id="age"
          name="age"
          type="number"
          min="16"
          max="50"
          value={formData.age}
          onChange={handleChange}
          placeholder="Enter age"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="role">Player Role</label>
        <select
          id="role"
          name="role"
          value={formData.role}
          onChange={handleChange}
          required
        >
          <option value="Batsman">Batsman</option>
          <option value="Bowler">Bowler</option>
          <option value="All-Rounder">All-Rounder</option>
          <option value="Wicket-Keeper">Wicket-Keeper</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="nationality">Nationality</label>
        <input
          id="nationality"
          name="nationality"
          type="text"
          value={formData.nationality}
          onChange={handleChange}
          placeholder="Enter nationality"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="team">Team</label>
        <select
          id="team"
          name="team"
          value={formData.team}
          onChange={handleChange}
          disabled={teamsLoading || teams.length === 0}
          required
        >
          <option value="">
            {teamsLoading ? "Loading teams..." : "Select a team"}
          </option>

          {teams.map((team) => (
            <option key={team._id} value={team._id}>
              {team.name} ({team.shortName})
            </option>
          ))}
        </select>

        {!teamsLoading && teams.length === 0 && (
          <p className="form-error">
            No teams available. Please create a team first.
          </p>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="photo">Player Photo URL</label>
        <input
          id="photo"
          name="photo"
          type="url"
          value={formData.photo}
          onChange={handleChange}
          placeholder="Enter photo URL"
        />
      </div>

      <div className="form-group">
        <label htmlFor="runs">Runs</label>
        <input
          id="runs"
          name="runs"
          type="number"
          min="0"
          value={formData.runs}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="wickets">Wickets</label>
        <input
          id="wickets"
          name="wickets"
          type="number"
          min="0"
          value={formData.wickets}
          onChange={handleChange}
        />
      </div>

      <div className="form-group checkbox-group">
        <label htmlFor="isActive">Active Player</label>
        <input
          id="isActive"
          name="isActive"
          type="checkbox"
          checked={formData.isActive}
          onChange={handleChange}
        />
      </div>

      <button type="submit" disabled={loading || teamsLoading}>
        {loading ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}

export default PlayerForm;

