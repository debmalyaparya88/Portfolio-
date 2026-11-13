
const express = require("express");
const Portfolio = require("../models/Portfolio");
const auth = require("../middleware/auth");

const router = express.Router();
// Get all public portfolios
router.get("/public", async (req, res) => {
  try {
    const portfolios = await Portfolio.find({ public: true })
      .populate("user", "name");

    res.json(
      portfolios
        .filter((portfolio) => portfolio.user)
        .map((portfolio) => ({
          id: portfolio._id,
          name: portfolio.user.name,
          headline: portfolio.headline,
          about: portfolio.about,
          skills: portfolio.skills,
          projects: portfolio.projects,
          education: portfolio.education,
        }))
    );
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to fetch portfolios",
    });
  }
});


/* Get one member's public portfolio by ID */
router.get("/public/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!require("mongoose").isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid portfolio ID.",
      });
    }

    const portfolio = await Portfolio.findOne({
      _id: id,
      public: true,
    }).populate("user", "name");

    if (!portfolio || !portfolio.user) {
      return res.status(404).json({
        message: "Public portfolio not found.",
      });
    }

    res.json({
      id: portfolio._id,
      name: portfolio.user.name,
      headline: portfolio.headline,
      about: portfolio.about,
      profileImage: portfolio.profileImage,
      skills: portfolio.skills,
      projects: portfolio.projects,
      education: portfolio.education,
    });
  } catch (error) {
    console.error("Fetch individual portfolio error:", error.message);
    res.status(500).json({
      message: "Failed to fetch portfolio.",
    });
  }
});


// Get the logged-in user's portfolio
router.get("/me", auth, async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({
      user: req.user._id,
    });

    if (!portfolio) {
      return res.status(404).json({
        message: "Portfolio not found.",
      });
    }

    res.json({ portfolio });
  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch portfolio.",
    });
  }
});

// Update the logged-in user's portfolio
router.put("/me", auth, async (req, res) => {
  try {
    const allowedFields = [
      "headline",
      "about",
      "profileImage",
      "skills",
      "education",
      "projects",
      "public",
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (Object.hasOwn(req.body, field)) {
        updates[field] = req.body[field];
      }
    }

    const portfolio = await Portfolio.findOneAndUpdate(
      { user: req.user._id },
      { $set: updates },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!portfolio) {
      return res.status(404).json({
        message: "Portfolio not found.",
      });
    }

    res.json({
      message: "Portfolio updated successfully!",
      portfolio,
    });
  } catch (error) {
    res.status(400).json({
      message: "Unable to update portfolio.",
    });
  }
});

module.exports = router;
