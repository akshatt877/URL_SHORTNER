const express = require("express");
const router = express.Router();
const { handleGetAllUsers, handleGetAllURLs, handleDeleteUser, handleDeleteURL, handleUpdateUserRole } = require("../controller/admin");

// Admin dashboard - shows all users and URLs
router.get("/", (req, res) => {
    res.render("admin");
});

// Get all users
router.get("/users", handleGetAllUsers);

// Get all URLs
router.get("/urls", handleGetAllURLs);

// Update user role
router.patch("/users/:id/role", handleUpdateUserRole);

// Delete a user
router.delete("/users/:id", handleDeleteUser);

// Delete a URL
router.delete("/urls/:id", handleDeleteURL);

module.exports = router;
