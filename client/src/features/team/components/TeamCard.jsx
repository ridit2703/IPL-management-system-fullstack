

// import { Link } from "react-router-dom";

// function TeamCard({ team, isAdmin, onDelete }) {
//   return (
//     <div className="team-card">
//       <Link
//         to={`/teams/${team._id}`}
//         className="team-card-main"
//       >
//         <img
//           src={team.logo}
//           alt={`${team.name} logo`}
//           className="team-logo"
//         />

//         <h2>{team.name}</h2>
//         <p>{team.shortName}</p>

//         <span>View Team →</span>
//       </Link>

//       {isAdmin && (
//         <div className="team-card-actions">
//           <Link
//             to={`/teams/edit/${team._id}`}
//             className="edit-btn"
//           >
//             Edit
//           </Link>

//           <button
//             type="button"
//             className="delete-btn"
//             onClick={() => onDelete(team._id)}
//           >
//             Delete
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }

// export default TeamCard;

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function TeamCard({ team, isAdmin, isLoggedIn, onDelete, isDeleting = false }) {
  const [showLoginPopup, setShowLoginPopup] = useState(false);
  const navigate = useNavigate();

  const handleViewTeam = (event) => {
    if (!isLoggedIn) {
      event.preventDefault();
      setShowLoginPopup(true);
    }
  };

  return (
    <>
      <article className="team-card">
        <Link
          to={`/teams/${team._id}`}
          className="team-card-main"
          onClick={handleViewTeam}
          aria-label={`View ${team.name} details`}
        >
          <div className="team-card-logo-wrapper">
            <img
              src={team.logo}
              alt={`${team.name} logo`}
              className="team-logo"
            />
          </div>

          <span className="team-card-badge">IPL FRANCHISE</span>

          <h2>{team.name}</h2>
          <p className="team-short-name">{team.shortName}</p>

          <span className="view-team-link">
            View Team <span aria-hidden="true">→</span>
          </span>
        </Link>

        {isAdmin && (
          <div className="team-card-actions">
            <Link to={`/teams/edit/${team._id}`} className="edit-btn">
              Edit
            </Link>

            <button
              type="button"
              className="delete-btn"
              onClick={() => onDelete(team._id)}
              disabled={isDeleting}
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </button>
          </div>
        )}
      </article>

      {showLoginPopup && (
        <div
          className="login-modal-overlay"
          onClick={() => setShowLoginPopup(false)}
        >
          <div
            className="login-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="login-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="login-modal-close"
              onClick={() => setShowLoginPopup(false)}
              aria-label="Close popup"
            >
              ×
            </button>

            <div className="login-modal-icon">🔒</div>

            <h2 id="login-modal-title">Login Required</h2>

            <p>
              Please log in to explore team details, view team information,
              and access more features.
            </p>

            <button
              className="login-modal-primary"
              onClick={() => navigate("/login")}
            >
              Login to Continue
            </button>

            <div className="login-modal-register">
              Don't have an account?{" "}
              <button onClick={() => navigate("/register")}>
                Register
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default TeamCard;
