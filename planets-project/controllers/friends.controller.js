const model = require("../models/friends.model");

function addFriends(req, res) {
  if (!req.body.name) {
    res.status(400).json({
      error: "Missing Friend name",
    });
    return;
  }

  const newFriend = {
    id: model.length,
    name: req.body.name,
  };
  model.push(newFriend);
  res.json(newFriend);
}

function addFriend(req, res) {
  const friendId = Number(req.params.friendId);
  const friend = model[friendId];

  if (friend) {
    res.status(200).json(friend);
  } else {
    res.status(404).json({
      error: "Friend Does not exist",
    });
  }

  res.send("<ul><li>Hello Einstein</li></ul>");
}

function getFriends(req, res) {
  res.json(model);
}

module.exports = {
  addFriends,
  addFriend,
  getFriends,
};
