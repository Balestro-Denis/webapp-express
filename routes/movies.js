const express = require("express");
const router = express.Router();
const moviesController = require("../controllers/moviesController");

router.get("/:id", moviesController.getMovieById);

router.get("/", (req, res) => {
  res.send("Lista film");
});

module.exports = router;
