const getTokenFromHeaders = (req) => {
  // Get the authorization header
  const headerObj = req.headers;
  // console.log(headers);
  // Split the header from the Bearer to get the token part
  const token = headerObj.authorization.split(" ")[1];
  // console.log(token);
  if (token !== undefined) {
    return token;
  } else {
    return false;
  }
};

module.exports = getTokenFromHeaders;
