const bcrypt = require("bcrypt");
const db = require("./database");

const username = "admin";
const password = "admin123";

bcrypt.hash(password, 10, (err, hash) => {
  if (err) {
    console.log(err);
  } else {
    db.run(
      "INSERT INTO admins (username, password) VALUES (?, ?)",
      [username, hash],
      () => {
        console.log("Admin created successfully.");
      }
    );
  }
});
