const express = require("express");
const app = express();
const port = 3000;
const middlewares = require("./middlewares/middleware");

const connection = require("./database/connection");

app.use(express.json());

app.use(express.static("public"));

const moviesRoutes = require("./routes/movies");
app.use("/movies", moviesRoutes);

app.get("/", (req, res) => {
  res.send("Ciao mondo");
});

app.use(middlewares.notFound);
app.use(middlewares.errorHandler);

app.listen(port, () => {
  console.log(`Server attivo su http://localhost:${port}`);
});
