
import mongoose from "mongoose";

const inningsSchema = new mongoose.Schema(
  {
    runs: {
      type: Number,
      default: 0,
      min: 0,
    },
    wickets: {
      type: Number,
      default: 0,
      min: 0,
      max: 10,
    },
    overs: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  { _id: false }
);

const matchSchema = new mongoose.Schema(
  {
    team1: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Team",
      required: true,
    },

    team2: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Team",
      required: true,
    },

    matchDate: {
      type: Date,
      required: true,
    },

    venue: {
      type: String,
      required: true,
      trim: true,
    },

    status: {
      type: String,
      enum: ["scheduled", "live", "completed", "abandoned"],
      default: "scheduled",
    },

    tossWinner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Team",
      default: null,
    },

    tossDecision: {
      type: String,
      enum: ["bat", "bowl"],
      default: null,
    },

    team1Score: {
      type: inningsSchema,
      default: () => ({}),
    },

    team2Score: {
      type: inningsSchema,
      default: () => ({}),
    },

    winner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Team",
      default: null,
    },

    resultSummary: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

// Prevent a team from playing against itself
matchSchema.pre("validate", function () {
  if (
    this.team1 &&
    this.team2 &&
    this.team1.toString() === this.team2.toString()
  ) {
    this.invalidate("team2", "A team cannot play against itself");
  }

  if (
    this.tossWinner &&
    this.team1 &&
    this.team2 &&
    ![this.team1.toString(), this.team2.toString()].includes(
      this.tossWinner.toString()
    )
  ) {
    this.invalidate("tossWinner", "Toss winner must be one of the playing teams");
  }

  if (
    this.winner &&
    this.team1 &&
    this.team2 &&
    ![this.team1.toString(), this.team2.toString()].includes(
      this.winner.toString()
    )
  ) {
    this.invalidate("winner", "Winner must be one of the playing teams");
  }
});

const Match = mongoose.model("Match", matchSchema);

export default Match;
