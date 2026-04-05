const { error } = require("console");
const express = require("express");
const { friendRoute } = require("./routes/friends.router");

const app = express();
const PORT = 3000;

app.use((req, res, next) => {
  const start = Date.now();
  next();
  const delta = Date.now() - start;
  console.log(`${req.method} ${req.url} ${delta}`);
});

app.use(express.json());

app.use("/friends", friendRoute);

app.listen(PORT, () => {
  console.log(PORT, "Listening");
});
