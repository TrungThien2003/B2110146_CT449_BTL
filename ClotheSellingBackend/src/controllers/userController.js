const { jwtRefreshToken } = require("../services/JWTokenService");
const userService = require("../services/userService");

const createUser = async (req, res) => {
  try {
    const { name, email, password, confirmPassword } = req.body;
    const regexEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const validEmail = regexEmail.test(email);
    if (
      !name ||
      !email ||
      !password ||
      !confirmPassword ||
      !validEmail ||
      !(password == confirmPassword)
    ) {
      return res.status(400).json({
        status: "Error",
        message: "Du lieu khong hop le",
        data: {
          name: name,
          email: email,
          password: password,
        },
      });
    }
    const response = await userService.createUser(req.body);
    if (response.status === "Ok") {
      return res.status(201).json(response);
    }
    return res.status(400).json(response);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const loginUser = async (req, res) => {
  console.log("Co chay");
  const { email, password } = req.body;
  const regexEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const validEmail = regexEmail.test(email);

  if (!email || !password || !validEmail) {
    return res.status(400).json({
      status: "Error",
      message: "Invalid input",
      data: { email },
    });
  }

  try {
    const response = await userService.loginUser({ email, password });
    const { refresh_token, ...newResponse } = response;

    if (response.status === "Ok" && refresh_token) {
      res.cookie("refresh_token", refresh_token, {
        httpOnly: true,
        secure: false,
        sameSite: "strict",
      });
      return res.status(200).json(newResponse);
    } else {
      return res.status(401).json(response);
    }
  } catch (error) {
    return res
      .status(500)
      .json({ status: "Error", message: "Internal Server Error" });
  }
};

const deleteUser = async (req, res) => {
  const id = req.params.id;
  if (id == null) {
    return res.status(400).json({
      status: "Ok",
      message: "Id is required",
    });
  }
  try {
    const response = await userService.deleteUser(id);
    if (response.status === "Ok") {
      return res.status(200).json(response);
    } else {
      return res.status(404).json(response);
    }
  } catch (error) {
    return res
      .status(500)
      .json({ status: "Error", message: "Internal Server Error" });
  }
};

const updateUser = async (req, res) => {
  const id = req.params.id;
  const data = req.body;
  if (id == null) {
    return res.status(400).json({
      status: "error",
      message: "Id is required",
    });
  }
  try {
    const user = await userService.updateUser(id, data);
    if (user.status === "Ok") {
      return res.status(200).json(user);
    }
    return res.status(404).json(user);
  } catch (error) {
    return res
      .status(500)
      .json({ status: "Error", message: "Internal Server Error" });
  }
};

const getDetails = async (req, res) => {
  try {
    console.log("get details");
    const id = req.params.id;
    if (id == null) {
      return res.status(400).json({
        status: "Error",
        message: "Id is required",
      });
    }

    const response = await userService.getDetails(id);
    if (res.status === "Ok") {
      return res.status(200).json(response);
    }
    return res.status(404).json(response);
  } catch (error) {
    console.log("error", error);
  }
};

const getAllUsers = async (req, res) => {
  try {
    const response = await userService.getAllUsers(req);
    if (response.status === "Ok") {
      return res.status(200).json(response);
    }
    return res.status(400).json(response);
  } catch (error) {
    return res
      .status(500)
      .json({ status: "Error", message: "Internal Server Error" });
  }
};

const refreshToken = async (req, res) => {
  try {
    const token = req.cookies.refresh_token;
    console.log("token o refresh token", token);
    if (token == null) {
      return res.status(400).json({
        status: "Ok",
        messsage: "The token is required",
      });
    }
    const response = await jwtRefreshToken(token);
    if (response.status === "Ok") {
      return res.status(200).json(response);
    }
    return res.status(401).json(response);
  } catch (ex) {
    return res.status(500).json({
      status: "Error",
      message: "Internal Server Error",
    });
  }
};

const signOut = (req, res) => {
  res.clearCookie("refresh_token");
  return res.status(200).json({
    status: "Ok",
    message: "Sign out successfully",
  });
};

module.exports = {
  createUser,
  loginUser,
  deleteUser,
  updateUser,
  getDetails,
  getAllUsers,
  refreshToken,
  signOut,
};
