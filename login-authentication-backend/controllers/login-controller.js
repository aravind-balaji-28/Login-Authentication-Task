const login = require("../models/login-model");
const jwt = require("jsonwebtoken");
exports.Login = async (req, res) => {
  try {
    let userinfo = await login.findOne({ email: req.body.email });
    if (!userinfo) {
      res.json({ status: false, message: "Login failure" });
    }
    let token = jwt.sign({ userId: userinfo._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
    res.json({
      status: true,
      message: "Login success",
      data: { token },
    });
  } catch (error) {
    console.log("error: login", error);
  }
};

exports.userProfile = async (req, res) => {
  console.log("req req.user: ", req.user.userId);
  try { 
    let userinfo = await login.findOne({ _id: req.user.userId }, { role: 1 });
    if (!userinfo) {
      res.json({ status: false, message: "Fetch profile failure" });
    }
    res.json({
      status: true,
      message: "Fetch profile success",
      data: { userinfo },
    });
  } catch (error) {
    console.log("error: Fetch profile", error);
  }
};
