
import { useEffect, useState } from "react";
import { createInvitation } from "../invitation.service";
import { getAllTeams } from "../../team/team.service";
import "./CreateInvitation.css";

function CreateInvitation() {
  const [form, setForm] = useState({
    email: "",
    role: "owner",
    team: "",
  });

  const [teams, setTeams] = useState([]);
  const [invitationUrl, setInvitationUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [teamsLoading, setTeamsLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchTeams = async () => {
      try {
        const response = await getAllTeams();
        setTeams(response.data?.data || response.data || []);
      } catch (err) {
        setError(err.message || "Failed to load teams.");
      } finally {
        setTeamsLoading(false);
      }
    };

    fetchTeams();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "role" && value === "admin" ? { team: "" } : {}),
    }));

    setInvitationUrl("");
    setError("");
    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setInvitationUrl("");

    if (form.role !== "admin" && !form.team) {
      setError("Please select a team.");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        email: form.email.trim(),
        role: form.role,
        ...(form.role !== "admin" ? { team: form.team } : {}),
      };

      const response = await createInvitation(payload);
      const url = response.data?.invitationUrl;

      setInvitationUrl(url || "");
      setMessage(
        response.message || "Invitation created successfully."
      );

      setForm({
        email: "",
        role: "owner",
        team: "",
      });
    } catch (err) {
      setError(err.message || "Could not create invitation.");
    } finally {
      setLoading(false);
    }
  };

  const copyInvitationLink = async () => {
    try {
      await navigator.clipboard.writeText(invitationUrl);
      setMessage("Invitation link copied!");
    } catch {
      setError("Unable to copy link. Please copy it manually.");
    }
  };

  return (
    <div className="invitation-page">
      <div className="invitation-card">
        <h2>Create Invitation</h2>
        <p>Invite an owner, player, or admin to the IPL Management System.</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter email address"
              required
            />
          </div>

          <div className="form-group">
            <label>Invite As</label>
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
            >
              <option value="owner">Owner</option>
              <option value="player">Player</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          {form.role !== "admin" && (
            <div className="form-group">
              <label>Select Team</label>
              <select
                name="team"
                value={form.team}
                onChange={handleChange}
                required
                disabled={teamsLoading}
              >
                <option value="">
                  {teamsLoading ? "Loading teams..." : "Choose a team"}
                </option>

                {teams.map((team) => (
                  <option key={team._id} value={team._id}>
                    {team.name} ({team.shortName})
                  </option>
                ))}
              </select>
            </div>
          )}

          {error && <p className="invitation-error">{error}</p>}
          {message && <p className="invitation-success">{message}</p>}

          <button type="submit" disabled={loading || teamsLoading}>
            {loading ? "Creating..." : "Create Invitation"}
          </button>
        </form>

        {invitationUrl && (
          <div className="invitation-result">
            <label>Invitation Link</label>
            <input value={invitationUrl} readOnly />

            <button type="button" onClick={copyInvitationLink}>
              Copy Invitation Link
            </button>

            <p>Share this link with the invited person. It expires after 24 hours.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default CreateInvitation;
