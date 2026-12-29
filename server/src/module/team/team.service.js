// import ApiError from "../../common/utils/api-error.js";
// import Team from "./team.model.js";



// const getAllTeams=async()=>{
//   const teams=await Team.find().sort({name:1});

//   console.log(teams)
//   return teams
// }


// const createTeam = async ({name, shortName, logo}) => {
//   const normalizedName = name.trim();
//   const normalizedShortName = shortName.trim().toUpperCase();

//   const existing = await Team.findOne({
//     $or: [
//       { name: normalizedName },
//       { shortName: normalizedShortName },
//     ],
//   });

//   if (existing) {
//     throw ApiError.conflict(
//       "Team name or short name already exists"
//     );
//   }

//   const team = await Team.create({
//     name: normalizedName,
//     shortName: normalizedShortName,
//     logo: logo.trim(),
//   });

//   return team;
// };

// const updateTeam=async(id,data)=>{
//   const team=await Team.findOneAndUpdate(id)

//   if(!team){
//     throw ApiError.notFound("Team not Found");
//   }

//   if(data.name!==undefined){
//     team.name=data.name.trim()
//   }

//   if (data.shortName !== undefined) {
//         team.shortName = data.shortName.trim().toUpperCase();
//     }

//     if (data.logo !== undefined) {
//         team.logo = data.logo.trim();
//     }
//     await team.save()
//     return team;
// }


// const deleteTeam = async (id) => {
//     const team = await Team.findById(id);

//     if (!team) {
//         throw ApiError.notFound("Team not found");
//     }

//     await Team.findByIdAndDelete(id);
//     console.log(team)

//     return team;
// };

// const getTeamById = async (id) => {
//   const team = await Team.findById(id);

//   if (!team) {
//     throw ApiError.notFound("Team not found");
//   }

//   return team;
// };
// export {getAllTeams,  getTeamById, createTeam ,updateTeam,deleteTeam};


import ApiError from "../../common/utils/api-error.js";
import Team from "./team.model.js";
import Player from "../player/player.model.js";
import Match from "../match/match.model.js";

const getAllTeams = async () => {
  const teams = await Team.find().sort({ name: 1 });
  return teams;
};

const createTeam = async ({ name, shortName, logo }) => {
  const normalizedName = name.trim();
  const normalizedShortName = shortName.trim().toUpperCase();

  const existing = await Team.findOne({
    $or: [
      { name: normalizedName },
      { shortName: normalizedShortName },
    ],
  });

  if (existing) {
    throw ApiError.conflict(
      "Team name or short name already exists"
    );
  }

  return await Team.create({
    name: normalizedName,
    shortName: normalizedShortName,
    logo: logo.trim(),
  });
};

const updateTeam = async (id, data) => {
  // FIX: Use findById instead of findOneAndUpdate(id)
  const team = await Team.findById(id);

  if (!team) {
    throw ApiError.notFound("Team not found");
  }

  if (data.name !== undefined) {
    team.name = data.name.trim();
  }

  if (data.shortName !== undefined) {
    team.shortName = data.shortName.trim().toUpperCase();
  }

  if (data.logo !== undefined) {
    team.logo = data.logo.trim();
  }

  await team.save();
  return team;
};

const deleteTeam = async (id) => {
  const team = await Team.findById(id);

  if (!team) {
    throw ApiError.notFound("Team not found");
  }

  await Team.findByIdAndDelete(id);
  return team;
};

const getTeamById = async (id) => {
  const team = await Team.findById(id);

  if (!team) {
    throw ApiError.notFound("Team not found");
  }

  return team;
};

// NEW: Get complete team details
const getTeamDetails = async (id) => {
  const team = await Team.findById(id);

  if (!team) {
    throw ApiError.notFound("Team not found");
  }

  // Get active squad
  const players = await Player.find({
    team: id,
    isActive: true,
  }).sort({ name: 1 });

  // Get completed matches involving this team
  const matches = await Match.find({
    $or: [
      { team1: id },
      { team2: id },
    ],
    status: "completed",
  })
    .populate("team1", "name shortName logo")
    .populate("team2", "name shortName logo")
    .populate("winner", "name shortName logo")
    .sort({ matchDate: -1 });

  // Calculate team statistics
  const matchesPlayed = matches.length;

  const wins = matches.filter(
    (match) =>
      match.winner &&
      match.winner._id.toString() === id.toString()
  ).length;

  const losses = matches.filter(
    (match) =>
      match.winner &&
      match.winner._id.toString() !== id.toString()
  ).length;

  // Completed matches without a winner (e.g. tied/no-result)
  const noResult = matchesPlayed - wins - losses;

  const winPercentage =
    matchesPlayed > 0
      ? Number(((wins / matchesPlayed) * 100).toFixed(2))
      : 0;

  // Get latest five completed matches
  const recentMatches = matches.slice(0, 5);

  // Calculate squad statistics
  const totalPlayers = players.length;

  const totalRuns = players.reduce(
    (total, player) => total + player.runs,
    0
  );

  const totalWickets = players.reduce(
    (total, player) => total + player.wickets,
    0
  );

  return {
    team,
    squad: {
      players,
      totalPlayers,
      totalRuns,
      totalWickets,
    },
    stats: {
      matchesPlayed,
      wins,
      losses,
      noResult,
      winPercentage,
    },
    recentMatches,
  };
};

export {
  getAllTeams,
  getTeamById,
  getTeamDetails,
  createTeam,
  updateTeam,
  deleteTeam,
};
