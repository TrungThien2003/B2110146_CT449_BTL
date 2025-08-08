const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  const token = req.headers.access_token;
  console.log("token", token);
  jwt.verify(token, "access_token", function (err, user) {
    if (err) {
      console.log("err", err);
      return res.status(200).json({
        message: "Invalid Authentication",
        status: "Error",
      });
    }

    // const {payload} = user;
    if (user.isAdmin || user.id == req.params.id) {
      console.log("authen xong");
      next();
    } else {
      return res.status(200).json({
        message: "The authentication failed",
        status: "Error",
      });
    }
  });
};
module.exports = { authMiddleware };
