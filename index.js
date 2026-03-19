const express = require("express");
const connection = require("./database/connection");

const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send("Ciao mondo");
});

app.listen(port, () => {
  console.log(`Server attivo su http://localhost:${port}`);
});
