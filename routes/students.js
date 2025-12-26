const express = require("express");
const db = require("../database");

const router = express.Router();

// View all students
router.get("/students", (req, res) => {
  db.all("SELECT * FROM students", [], (err, rows) => {
    if (err) {
      return res.send("Error fetching students");
    }
    res.render("students", { students: rows });
  });
});

// Show add student form
router.get("/students/add", (req, res) => {
  res.render("addStudent");
});

// Add student
router.post("/students/add", (req, res) => {
  const { matric, name, department, level } = req.body;

  db.run(
    "INSERT INTO students (matric, name, department, level) VALUES (?, ?, ?, ?)",
    [matric, name, department, level],
    (err) => {
      if (err) {
        return res.send("Error adding student (maybe duplicate matric)");
      }
      res.redirect("/students");
    }
  );
});

// Delete student
router.get("/students/delete/:id", (req, res) => {
  const id = req.params.id;

  db.run("DELETE FROM students WHERE id = ?", [id], (err) => {
    if (err) {
      return res.send("Error deleting student");
    }
    res.redirect("/students");
  });
});

// Show edit student form
router.get("/students/edit/:id", (req, res) => {
  const id = req.params.id;

  db.get("SELECT * FROM students WHERE id = ?", [id], (err, student) => {
    if (err) {
      return res.send("Error loading student");
    }
    res.render("editStudent", { student });
  });
});

// Update student
router.post("/students/edit/:id", (req, res) => {
  const id = req.params.id;
  const { matric, name, department, level } = req.body;

  db.run(
    "UPDATE students SET matric=?, name=?, department=?, level=? WHERE id=?",
    [matric, name, department, level, id],
    (err) => {
      if (err) {
        return res.send("Error updating student");
      }
      res.redirect("/students");
    }
  );
});


module.exports = router;
