const getTokenFromHeaders = require("../utiles/getTokenFromHeaders");
const verifyToken = require("../utiles/verifytoken");

const isLogin = async (req, res, next) => {
  //get token from headers
  const token = getTokenFromHeaders(req);
  //verify token
  const decodedUser = verifyToken(token);
  //attach the user to the req object
  //req.userAuth means your id is stored in the req.userAuth
  req.userAuth = decodedUser.id;
  if (!decodedUser) {
    return res.json({
      success: "failed",
      message: "invaild or expired token,please login again",
    });
  } else {
    next();
  }
};
module.exports = isLogin;
