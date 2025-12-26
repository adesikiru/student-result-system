const express = require("express");
const db = require("../database");

const router = express.Router();

// View all courses
router.get("/courses", (req, res) => {
    db.all("SELECT * FROM courses", [], (err, rows) => {
        if (err) {
            return res.send("Error fetching courses");
        }
        res.render("courses", { courses: rows });
    });
});

// Show add course form
router.get("/courses/add", (req, res) => {
    res.render("addCourse");
});

// Add course
router.post("/courses/add", (req, res) => {
    const { course_code, course_title, units } = req.body;

    db.run(
        "INSERT INTO courses (course_code, course_title, units) VALUES (?, ?, ?)",
        [course_code, course_title, units],
        (err) => {
            if (err) {
                return res.send("Error adding course");
            }
            res.redirect("/courses");
        }
    );
});

// Delete course
router.get("/courses/delete/:id", (req, res) => {
    const id = req.params.id;

    db.run("DELETE FROM courses WHERE id = ?", [id], (err) => {
        if (err) {
            return res.send("Error deleting course");
        }
        res.redirect("/courses");
    });
});

module.exports = router;
