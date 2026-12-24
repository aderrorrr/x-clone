const { users, posts } = require("../data");

const view = (p, uid) => ({ ...p, likes: p.likes.length, liked: p.likes.includes(uid) });

exports.auth = (req, res, next) => {
  req.user = users.find((u) => u.id === Number(req.headers["x-user-id"]));
  if (!req.user) return res.status(401).json({ error: "Please log in again" });
  next();
};

exports.onboard = (req, res) => {
  const { name, handle, bio, following } = req.body;
  if (!name || !handle) return res.status(400).json({ error: "Name and handle required" });
  if (users.some((u) => u !== req.user && u.handle === handle))
    return res.status(409).json({ error: "Handle taken" });
  Object.assign(req.user, { name, handle, bio, following });
  res.json({ ok: true });
};

exports.feed = (req, res) =>
  res.json(posts.filter((p) => !p.parentId).map((p) => view(p, req.user.id)));

exports.create = (req, res) => {
  const text = (req.body.text || "").trim();
  if (!text || text.length > 280) return res.status(400).json({ error: "Write 1-280 characters" });
  const { name, handle } = req.user;
  const post = { id: Date.now(), name, handle, text, likes: [] };
  posts.unshift(post);
  res.status(201).json(view(post, req.user.id));
};

exports.like = (req, res) => {
  const post = posts.find((p) => p.id === Number(req.params.id));
  if (!post) return res.status(404).json({ error: "Post not found" });
  const i = post.likes.indexOf(req.user.id);
  if (i === -1) post.likes.push(req.user.id);
  else post.likes.splice(i, 1);
  res.json(view(post, req.user.id));
};
exports.thread = (req, res) => {
  const post = posts.find((p) => p.id === Number(req.params.id));
  if (!post) return res.status(404).json({ error: "Post not found" });
  const replies = posts.filter((p) => p.parentId === post.id);
  res.json({ post: view(post, req.user.id), replies: replies.map((p) => view(p, req.user.id)) });
};

exports.reply = (req, res) => {
  const text = (req.body.text || "").trim();
  const parentId = Number(req.params.id);
  if (!posts.some((p) => p.id === parentId)) return res.status(404).json({ error: "Post not found" });
  if (!text || text.length > 280) return res.status(400).json({ error: "Write 1-280 characters" });
  const { name, handle } = req.user;
  const reply = { id: Date.now(), parentId, name, handle, text, likes: [] };
  posts.push(reply);
  res.status(201).json(view(reply, req.user.id));
};
exports.profile = (req, res) => {
  const u = users.find((x) => x.handle === req.params.handle);
  if (!u) return res.status(404).json({ error: "User not found" });
  res.json({
    id: u.id, name: u.name, handle: u.handle, bio: u.bio,
    following: (u.following || []).length,
    followers: users.filter((x) => (x.following || []).includes(u.handle)).length,
    isFollowing: (req.user.following || []).includes(u.handle),
    isMe: u.id === req.user.id,
    posts: posts.filter((p) => p.handle === u.handle).map((p) => view(p, req.user.id)),
  });
};

exports.follow = (req, res) => {
  const u = users.find((x) => x.id === Number(req.params.id));
  if (!u || u === req.user) return res.status(400).json({ error: "Can't follow this user" });
  const list = req.user.following || [];
  req.user.following = list.includes(u.handle)
    ? list.filter((h) => h !== u.handle)
    : [...list, u.handle];
  res.json({ ok: true });
};