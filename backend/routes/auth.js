const router = require("express").Router();
const auth = require("../controllers/auth");

router.post("/signup", auth.signup);
router.post("/login", auth.login);
router.get("/me", auth.me);

module.exports = router;