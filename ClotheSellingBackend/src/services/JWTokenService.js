const jwt = require("jsonwebtoken");

const generalAccessToken = (payload) => {
  const accessToken = jwt.sign(
    {
      ...payload,
    },
    "access_token",
    { expiresIn: "300s" }
  );
  return accessToken;
};

const generalRefreshToken = (payload) => {
  const refreshToken = jwt.sign(
    {
      ...payload,
    },
    "refresh_token",
    { expiresIn: "30days" }
  );
  return refreshToken;
};

const jwtRefreshToken = async (token) => {
  // return new Promise(async (resolve, reject) => {
  //   try {
  //     jwt.verify(token, "refresh_token", async function (err, user) {
  //       if (err) {
  //         resolve({
  //           status: "Ok",
  //           message: "The authentication failed",
  //         });
  //       }

  //       const access_token = await generalAccessToken({
  //         id: user.id,
  //         isAdmin: user.isAdmin,
  //       });
  //       resolve({
  //         status: "Oki",
  //         message: "Success cap lai roi",
  //         access_token,
  //       });
  //     });
  //   } catch (ex) {
  //     reject(ex);
  //   }
  // });
  try {
    const user = jwt.verify(token, 'refresh_token');
    const access_token = generalAccessToken({
      id: user.id,
      isAdmin: user.isAdmin,
    });
    return {
      status: "Ok",
      message: "Refresh token success",
      access_token,
    };
  } catch (err) {
    return {
      status: "Error",
      message: "The authentication failed",
    };
  }
};
module.exports = {
  generalAccessToken,
  generalRefreshToken,
  jwtRefreshToken,
};
