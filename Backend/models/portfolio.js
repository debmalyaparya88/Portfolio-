
const mongoose = require("mongoose");

const portfolioSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    headline: {
      type: String,
      default: "Aspiring Software Engineer",
    },

    about: {
      type: String,
      default: "",
    },

    profileImage: {
      type: String,
      default: "",
    },

    skills: {
      type: [String],
      default: [],
    },

    education: [
      {
        institution: String,
        degree: String,
        year: String,
      },
    ],

    projects: [
      {
        title: {
          type: String,
          required: true,
        },
        description: String,
        techStack: [String],
        projectUrl: String,
        githubUrl: String,
      },
    ],

    public: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Portfolio", portfolioSchema);
