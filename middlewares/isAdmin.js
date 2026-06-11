const User = require("../model/User/User");
const getTokenFromHeaders = require("../utiles/getTokenFromHeaders");
const verifyToken = require("../utiles/verifytoken");

const isAdmin = async (req, res, next) => {
  //get token from headers
  const token = getTokenFromHeaders(req);
  //verify token
  const decodedUser = verifyToken(token);
  //attach the user to the req object
  //req.userAuth means your id is stored in the req.userAuth
  req.userAuth = decodedUser.id;
  console.log(decodedUser.id, "Admin");
  const user = await User.findById(decodedUser.id);
  if (user.isAdmin) {
    next();
  } else {
    res.json({
      success: "failed",
      message: "You are not an admin, access denied",
    });
  }
};
module.exports = isAdmin;
