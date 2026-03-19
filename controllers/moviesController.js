const connection = require("../database/connection");

function getMovieById(req, res) {
  const id = req.params.id;

  connection.query("SELECT * FROM movies WHERE id = ?", [id], (err, movie) => {
    if (err) return res.send("Errore");

    connection.query(
      "SELECT * FROM reviews WHERE movie_id = ?",
      [id],
      (err, reviews) => {
        if (err) return res.send("Errore");

        movie[0].reviews = reviews;

        res.json(movie[0]);
      },
    );
  });
}

module.exports = {
  getMovieById,
};
