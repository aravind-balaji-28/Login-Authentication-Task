var express = require("express");
var router = express.Router();
var loginController = require("../controllers/login-controller");
const jwt = require("jsonwebtoken");
/* GET home page. */
router.get("/", function (req, res, next) {
  res.render("index", { title: "Express" });
});
const verify = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  console.log("authHeader: ", authHeader);
  if (!authHeader) {
    return res.json({
      status: false,
      message: "Authorized",
    });
  }
  const decode = jwt.verify(authHeader, process.env.JWT_SECRET);
  console.log("decode: ", decode);

  req.user = {
    userId: decode.userId,
  };
  next();
};
router.post("/login", loginController.Login);
router.get("/userProfile", verify, loginController.userProfile);

module.exports = router;
