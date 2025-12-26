const express = require("express");
const session = require("express-session");
const studentRoutes = require("./routes/students");
const courseRoutes = require("./routes/courses");
const resultRoutes = require("./routes/results");
/* const { isAuthenticated, isAdmin } = require("./middleware/auth"); */



const app = express();
app.use(express.static("public"));


// ✅ MUST COME BEFORE ROUTES
app.use(express.urlencoded({ extended: true }));


app.set("view engine", "ejs");

app.use(
    session({
        secret: "result-system-secret",
        resave: false,
        saveUninitialized: true
    })
);


// Protected dashboard
function isAuthenticated(req, res, next) {
    if (req.session.admin) {
        next();
    } else {
        res.redirect("/login");
    }
}

function isAdmin(req, res, next) {
    if (req.session.user.role === "admin") { next() } else {
        res.send("Access denied");
    };
}

// Routes
const authRoutes = require("./routes/auth");
app.use(authRoutes);
app.use(isAuthenticated, studentRoutes);
app.use(isAuthenticated, courseRoutes);
app.use(isAuthenticated, resultRoutes);
app.use("/students", isAuthenticated, isAdmin);
app.use("/courses", isAuthenticated, isAdmin);
app.use("/results", isAuthenticated);





app.get("/dashboard", isAuthenticated, (req, res) => {
    res.render("dashboard");
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
