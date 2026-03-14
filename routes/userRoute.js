const express = require("express");
const router = express.Router();
const userController = require("../controller/userController");

router.post("/register", userController.createUser);
router.post("/login", userController.loginUser);
router.put("/update", userController.userUpdate);
router.delete("/delete", userController.deleteUsers);

module.exports = router;