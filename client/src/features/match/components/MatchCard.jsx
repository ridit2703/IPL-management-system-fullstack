
// import { Link } from "react-router-dom";
// import "../Match.css";

// function MatchCard({ match, isAdmin, onDelete }) {
//   const team1 = match.team1;
//   const team2 = match.team2;

//   const formatDate = (date) => {
//     return new Date(date).toLocaleString("en-IN", {
//       dateStyle: "medium",
//       timeStyle: "short",
//     });
//   };

//   return (
//     <div className="match-card">
//       <div className="match-card-header">
//         <span className={`match-status ${match.status}`}>
//           {match.status}
//         </span>

//         <span className="match-venue">{match.venue}</span>
//       </div>

//       <div className="match-teams">
//         <div className="match-team">
//           {team1?.logo && (
//             <img src={team1.logo} alt={team1.name} />
//           )}
//           <h3>{team1?.shortName || team1?.name}</h3>

//           <p>
//             {match.team1Score?.runs ?? 0}/
//             {match.team1Score?.wickets ?? 0}
//           </p>
//         </div>

//         <span className="match-vs">VS</span>

//         <div className="match-team">
//           {team2?.logo && (
//             <img src={team2.logo} alt={team2.name} />
//           )}
//           <h3>{team2?.shortName || team2?.name}</h3>

//           <p>
//             {match.team2Score?.runs ?? 0}/
//             {match.team2Score?.wickets ?? 0}
//           </p>
//         </div>
//       </div>

//       <div className="match-date">
//         {formatDate(match.matchDate)}
//       </div>

//       {match.status === "completed" && match.resultSummary && (
//         <p className="match-result">{match.resultSummary}</p>
//       )}

//       <div className="match-actions">
//         <Link to={`/matches/${match._id}`} className="match-view-btn">
//           View Details
//         </Link>

//         {isAdmin && (
//           <>
//             <Link
//               to={`/matches/edit/${match._id}`}
//               className="match-edit-btn"
//             >
//               Edit
//             </Link>

//             <button
//               className="match-delete-btn"
//               onClick={() => onDelete(match._id)}
//             >
//               Delete
//             </button>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }

// export default MatchCard;



import { Link } from "react-router-dom";
import "../Match.css";

function MatchCard({ match, isAdmin, onDelete }) {
  const team1 = match.team1;
  const team2 = match.team2;

  const formatDate = (date) => {
    return new Date(date).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  return (
    <div className="match-card">
      <div className="match-card-header">
        <span className={`match-status ${match.status}`}>
          {match.status}
        </span>

        <span className="match-venue">{match.venue}</span>
      </div>

      <div className="match-teams">
        <div className="match-team">
          {team1?.logo && (
            <img src={team1.logo} alt={team1.name} />
          )}

          <h3>{team1?.shortName || team1?.name}</h3>

          <p className="match-score">
            {match.team1Score?.runs ?? 0}/
            {match.team1Score?.wickets ?? 0}
          </p>
        </div>

        <span className="match-vs">VS</span>

        <div className="match-team">
          {team2?.logo && (
            <img src={team2.logo} alt={team2.name} />
          )}

          <h3>{team2?.shortName || team2?.name}</h3>

          <p className="match-score">
            {match.team2Score?.runs ?? 0}/
            {match.team2Score?.wickets ?? 0}
          </p>
        </div>
      </div>

      <div className="match-date">
        {formatDate(match.matchDate)}
      </div>

      {match.status === "completed" && match.resultSummary && (
        <p className="match-result">{match.resultSummary}</p>
      )}

      <div className="match-card-actions">
        <Link to={`/matches/${match._id}`} className="match-view-btn">
          View Details
        </Link>

        {isAdmin && (
          <>
            <Link
              to={`/matches/edit/${match._id}`}
              className="match-edit-btn"
            >
              Edit
            </Link>

            <button
              className="match-delete-btn"
              onClick={() => onDelete(match._id)}
            >
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default MatchCard;
