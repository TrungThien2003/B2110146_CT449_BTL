const User = require("../models/userModel");
const bcrypt = require("bcrypt");
const { generalAccessToken, generalRefreshToken } = require("./JWTokenService");

const createUser = async (newUser) => {
  //   return new Promise(async (resolve, reject) => {
  //     const { name, email, password } = newUser;

  //     try {
  //       const isExitEmail = await User.findOne({ email: email });

  //       if (isExitEmail) {
  //         resolve({
  //           status: "Error  ",
  //           message: "Email address already being used",
  //           data: isExitEmail,
  //         });
  //       }
  //       const hashPassword = await bcrypt.hashSync(password, 10);
  //       console.log("hash", hashPassword);

  //       const createdUser = await User.create({
  //         name,
  //         email,
  //         password: hashPassword,
  //       });

  //       if (createdUser) {
  //         resolve({
  //           status: "Ok",
  //           message: "Successfully create user",
  //           data: createUser,
  //         });
  //       }
  //     } catch (error) {
  //       reject(error);
  //     }
  //   });
  const { name, email, password } = newUser;

  try {
    const isExitEmail = await User.findOne({ email: email });
    if (isExitEmail) {
      return {
        status: "Error",
        message: "Email address already being used",
        data: isExitEmail,
      };
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const createdUser = await User.create({
      name,
      email,
      password: hashPassword,
    });

    if (createdUser) {
      return {
        status: "Ok",
        message: "Successfully created user",
        data: createdUser,
      };
    }
  } catch (error) {
    throw error;
  }
};

const loginUser = async (user) => {
  // return new Promise(async (resolve, reject) => {
  //   const { email, password } = user;
  //   try {
  //     const isExitedUser = await User.findOne({ email: email });
  //     if (!isExitedUser) {
  //       resolve({
  //         status: "Error",
  //         message: "Email is invalid",
  //       });
  //     }

  //     const comparePassword = bcrypt.compareSync(
  //       password,
  //       isExitedUser.password
  //     );
  //     const accessToken = await generalAccessToken({
  //       id: isExitedUser.id,
  //       isAdmin: isExitedUser.isAdmin,
  //     });

  //     const refreshToken = await generalRefreshToken({
  //       id: isExitedUser.id,
  //       isAdmin: isExitedUser.isAdmin,
  //     });
  //     if (!comparePassword) {
  //       resolve({
  //         status: "Error",
  //         message: "Password or username is incorrect",
  //       });
  //     }

  //     if (comparePassword) {
  //       console.log("login sucessfully");
  //       resolve({
  //         status: "Ok",
  //         message: "Login succcessfully",
  //         access_token: accessToken,
  //         refresh_token: refreshToken,
  //       });
  //     } else {
  //       resolve({
  //         status: "Error",
  //         message: "Login fail",
  //       });
  //     }
  //   } catch (ex) {
  //     reject(ex);
  //   }
  // });
  const { email, password } = user;
  try {
    const isExitedUser = await User.findOne({ email: email });
    if (!isExitedUser) {
      return {
        status: "Error",
        message: "Email is invalid",
      };
    }

    const comparePassword = await bcrypt.compare(
      password,
      isExitedUser.password
    );
    if (!comparePassword) {
      return {
        status: "Error",
        message: "Password or username is incorrect",
      };
    }

    const accessToken = generalAccessToken({
      id: isExitedUser.id,
      isAdmin: isExitedUser.isAdmin,
    });

    const refreshToken = generalRefreshToken({
      id: isExitedUser.id,
      isAdmin: isExitedUser.isAdmin,
    });

    return {
      status: "Ok",
      message: "Login successfully",
      access_token: accessToken,
      refresh_token: refreshToken,
    };
  } catch (ex) {
    throw ex;
  }
};

const deleteUser = async (id) => {
  try {
    const object = await User.findById({ _id: id });
    if (!object) {
      return {
        status: "Error",
        message: "User not found",
      };
    }
    const deletedObj = await User.deleteOne({ _id: id });
    return {
      status: "Ok",
      message: "User is deleted successfully",
      data: deletedObj,
    };
  } catch (ex) {
    throw ex;
  }
};
const updateUser = async (id, data) => {
  try {
    const user = await User.findById({ _id: id });
    if (!user) {
      return {
        status: "Error",
        message: "Id is not found",
      };
    }

    const updatedUser = await User.findOneAndUpdate({ _id: id }, data, {
      new: true,
    });
    return {
      status: "Ok",
      message: "Update User Successfully",
      data: updatedUser,
    };
  } catch (ex) {
    throw ex;
  }
};

const getDetails = async (id) => {
  try {
    const userObj = await User.findById({ _id: id });
    if (!userObj) {
      return {
        status: "Error",
        message: "User not found",
      };
    }
    return {
      status: "Ok",
      message: "Find Successfully",
      data: userObj,
    };
  } catch (ex) {
    throw ex;
  }
};

const getAllUsers = async (req) => {
  try {
    const { limit = 100, page = 0, name } = req.query;
    const query = {};
    const limitNum = Number(limit);
    const pageNum = Number(page);

    if (name) {
      query.name = { $regex: name, $options: "i" };
    }

    const count = await User.countDocuments(query);
    const users = await User.find(query)
      .limit(limitNum)
      .skip(limitNum * pageNum);

    return {
      data: users,
      status: "Ok",
      currentPage: pageNum + 1,
      totalPage: Math.ceil(count / limitNum),
    };
  } catch (error) {
    console.error("Error fetching users:", error);
    throw error;
  }
};

module.exports = {
  createUser,
  loginUser,
  deleteUser,
  updateUser,
  getDetails,
  getAllUsers,
};
