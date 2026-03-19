function notFound(req, res) {
  res.status(404).json({
    error: "Rotta non trovata",
  });
}

function errorHandler(err, req, res, next) {
  console.log(err);

  res.status(500).json({
    error: "Errore interno del server",
  });
}

module.exports = {
  notFound,
  errorHandler,
};
