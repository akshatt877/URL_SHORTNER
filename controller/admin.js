const User = require("../models/user");
const URL = require("../models/models");

// Get all users
async function handleGetAllUsers(req, res) {
    try {
        const users = await User.find({}).select("-password"); // Exclude password
        return res.json({ users });
    } catch (err) {
        return res.status(500).json({ error: "Failed to fetch users" });
    }
}

// Get all URLs
async function handleGetAllURLs(req, res) {
    try {
        const urls = await URL.find({}).populate("createdBy", "name email");
        return res.json({ urls });
    } catch (err) {
        return res.status(500).json({ error: "Failed to fetch URLs" });
    }
}

// Update user role
async function handleUpdateUserRole(req, res) {
    try {
        const { id } = req.params;
        const { role } = req.body;

        if (!["Normal", "Admin"].includes(role)) {
            return res.status(400).json({ error: "Invalid role. Must be 'Normal' or 'Admin'" });
        }

        const user = await User.findByIdAndUpdate(
            id,
            { role },
            { new: true }
        ).select("-password");

        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        return res.json({ message: "User role updated", user });
    } catch (err) {
        return res.status(500).json({ error: "Failed to update user role" });
    }
}

// Delete a user
async function handleDeleteUser(req, res) {
    try {
        const { id } = req.params;
        
        // Prevent admin from deleting themselves
        if (req.user._id === id) {
            return res.status(400).json({ error: "Cannot delete yourself" });
        }

        const user = await User.findByIdAndDelete(id);
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        // Also delete all URLs created by this user
        await URL.deleteMany({ createdBy: id });

        return res.json({ message: "User and their URLs deleted successfully" });
    } catch (err) {
        return res.status(500).json({ error: "Failed to delete user" });
    }
}

// Delete a URL
async function handleDeleteURL(req, res) {
    try {
        const { id } = req.params;
        const url = await URL.findByIdAndDelete(id);
        
        if (!url) {
            return res.status(404).json({ error: "URL not found" });
        }

        return res.json({ message: "URL deleted successfully" });
    } catch (err) {
        return res.status(500).json({ error: "Failed to delete URL" });
    }
}

module.exports = {
    handleGetAllUsers,
    handleGetAllURLs,
    handleUpdateUserRole,
    handleDeleteUser,
    handleDeleteURL,
};
