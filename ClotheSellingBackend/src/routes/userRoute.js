const authMiddleware = require("../middleware/authMiddleware");
const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");

router.post("/sign-up", userController.createUser);
router.post("/sign-in", userController.loginUser);
router.delete(
  "/delete/:id",
  authMiddleware.authMiddleware,
  userController.deleteUser
);
router.put(
  "/update/:id",
  // authMiddleware.authMiddleware,
  userController.updateUser
);
router.post("/refresh-token", userController.refreshToken);
router.get(
  "/details/:id",
  // authMiddleware.authMiddleware,
  userController.getDetails
);
router.get("/sign-out", userController.signOut);
router.get("/get-all", userController.getAllUsers);

module.exports = router;
