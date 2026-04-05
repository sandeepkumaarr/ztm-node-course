const express = require("express");
const app = express();

const {
  addFriends,
  addFriend,
  getFriends,
} = require("../controllers/friends.controller");

const friendRoute = express.Router();

friendRoute.post("/", addFriends);

friendRoute.get("/", getFriends);

friendRoute.get("/:friendId", addFriend);

module.exports = { friendRoute };
