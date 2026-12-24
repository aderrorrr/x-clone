const bcrypt = require("bcryptjs");
const { users } = require("../data");

exports.signup = (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: "Fill both fields" });
  if (users.some((u) => u.username === username))
    return res.status(409).json({ error: "Username taken" });

  const user = { id: Date.now(), username, password: bcrypt.hashSync(password, 10) };
  users.push(user);
  res.status(201).json({ id: user.id, username });
};

exports.login = (req, res) => {
  const { username, password } = req.body;
  const user = users.find((u) => u.username === username);
  if (!user || !user.password || !bcrypt.compareSync(password || "", user.password))
    return res.status(401).json({ error: "Wrong username or password" });
  res.json({ id: user.id, username });
};

exports.me = (req, res) => {
  const user = users.find((u) => u.id === Number(req.headers["x-user-id"]));
  if (!user) return res.status(401).json({ error: "Not logged in" });
  res.json({ id: user.id, username: user.username });
};

