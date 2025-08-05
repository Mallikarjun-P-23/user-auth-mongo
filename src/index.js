const express = require("express");
const app = express();
const path = require("path");
const hbs = require("hbs");
const collection = require("./mongodb");

const tempelatePath = path.join(__dirname, "../templates");

app.use(express.json());
app.set("view engine", "hbs");
app.set("views", tempelatePath);
app.use(express.urlencoded({ extended: false }));

app.get("/", (req, res) => {
  res.render("login");
});
app.get("/signup", (req, res) => {
  res.render("signup");
});

app.post("/signup", async (req, res) => {
  try {
    const { name, password } = req.body;

    if (!name || !password) {
      return res.render("signup", {
        error: "Both username and password are required.",
      });
    }

    if (password.length < 7) {
      return res.render("signup", {
        error: "Password must be at least 7 characters long.",
      });
    }

    // Check if user already exists
    const existingUser = await collection.findOne({ name });
    if (existingUser) {
      return res.render("signup", {
        error: "Username already exists. Please choose a different one.",
      });
    }

    const data = {
      name,
      password,
    };

    await collection.insertMany([data]);
    console.log("User created successfully:", name);
    res.render("home");
  } catch (error) {
    console.error("Signup error:", error);
    res.render("signup", {
      error: "An error occurred during signup. Please try again.",
    });
  }
});

app.all("/login", async (req, res) => {
  if (req.method === "GET") {
    res.render("login");
  } else if (req.method === "POST") {
    try {
      const check = await collection.findOne({ name: req.body.name });

      if (check && check.password === req.body.password) {
        res.render("profile", { 
          username: check.name,
          joinDate: check._id.getTimestamp().toDateString()
        });
      } else {
        res.render("login", {
          error: "Wrong Password or Username!"
        });
      }
    } catch (error) {
      console.error("Login error:", error);
      res.render("login", {
        error: "An error occurred. Please try again."
      });
    }
  }
});

app.get("/dashboard", (req, res) => {
  res.render("profile", { 
    username: "Guest",
    joinDate: new Date().toDateString()
  });
});

app.get("/logout", (req, res) => {
  res.redirect("/login");
});

app.listen(3000, () => {
  console.log("Port Connected at the following website http://localhost:3000/");
});
