const { error } = require("console");
const express = require("express");
const app = express();
const PORT = 3000;

const friends = [
  {
    id: 0,
    name: "Sir Albert Einstein",
  },
  {
    id: 1,
    name: "Sir Issac Newton",
  },
];

app.use((req, res, next) => {
  const start = Date.now();
  next();
  const delta = Date.now() - start;
  console.log(`${req.method} ${req.url} ${delta}`);
});

app.use(express.json());

app.post("/friends", (req, res) => {
  if (!req.body.name) {
    res.status(400).json({
      error: "Missing Friend name",
    });
    return;
  }

  const newFriend = {
    id: friends.length,
    name: req.body.name,
  };
  friends.push(newFriend);
  res.json(newFriend);
});

app.get("/friends", (req, res) => {
  res.json(friends);
});

app.get("/friends/:friendId", (req, res) => {
  const friendId = Number(req.params.friendId);
  const friend = friends[friendId];

  if (friend) {
    res.status(200).json(friend);
  } else {
    res.status(404).json({
      error: "Friend Does not exist",
    });
  }

  res.send("<ul><li>Hello Einstein</li></ul>");
});

app.listen(PORT, () => {
  console.log(PORT, "Listening");
});
