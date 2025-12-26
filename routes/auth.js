const express = require("express");
const bcrypt = require("bcrypt");
const db = require("../database");

const router = express.Router();

// Login page
router.get("/login", (req, res) => {
    res.render("login");
});

// Login logic
router.post("/login", (req, res) => {
    const { username, password } = req.body;

    db.get(
        "SELECT * FROM admins WHERE username = ?",
        [username],
        (err, admin) => {
            if (err || !admin) {
                return res.send("Invalid username or password");
            }

            bcrypt.compare(password, admin.password, (err, result) => {
                if (result) {
                    req.session.admin = admin;
                    res.redirect("/dashboard");
                } else {
                    res.send("Invalid username or password");
                }
            });
        }
    );
});

// Logout
router.get("/logout", (req, res) => {
    req.session.destroy();
    res.redirect("/login");
});

module.exports = router;
