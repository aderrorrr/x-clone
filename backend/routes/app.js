const router = require("express").Router();
const c = require("../controllers/app");

router.put("/users/onboarding", c.auth, c.onboard);
router.get("/posts/feed", c.auth, c.feed);
router.post("/posts", c.auth, c.create);
router.post("/posts/:id/like", c.auth, c.like);
router.get("/posts/:id", c.auth, c.thread);
router.post("/posts/:id/reply", c.auth, c.reply);
router.get("/users/:handle", c.auth, c.profile);
router.post("/users/:id/follow", c.auth, c.follow);

module.exports = router;