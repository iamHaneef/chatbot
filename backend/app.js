import express from "express";
import cors from "cors";
import User from "./mongo.js";

const app = express();

app.use(cors());
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
  res.send("Backend Running");
});

//REGISTER PAGE

app.post("/register", async (req, res) => {
  const username = req.body.username?.trim();
  const email = req.body.email?.trim();
  const password = req.body.password?.trim();

  if (!username || !email || !password) {
    return res.json("emptyfields");
  }
  if (username.length < 3) {
    return res.json("shortusername");
  }

  if (username.length > 20) {
    return res.json("longusername");
  }

  const usernameRegex = /^[a-zA-Z0-9_]+$/;

  if (!usernameRegex.test(username)) {
    return res.json("invalidusername");
  }

  if (password.length < 6) {
    return res.json("shortpassword");
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    return res.json("invalidemail");
  }

  try {
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.json("exist");
    }

    await User.create({
      username,
      email,
      password,
    });

    return res.json("notexist");
  } catch (error) {
    console.log(error);
    return res.status(500).json("error");
  }
});

// LOGIN PAGE

app.post("/login", async (req, res) => {
  const email = req.body.email?.trim();
  const password = req.body.password?.trim();

  if (!email || !password) {
    return res.json("emptyfields");
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    return res.json("invalidemail");
  }

  try {
    const existingUser = await User.findOne({ email });

    if (!existingUser) {
      return res.json("notexist");
    }

    if (existingUser.password !== password) {
      return res.json("wrongpassword");
    }

    return res.json({
      status: "exist",
      username: existingUser.username,
      email: existingUser.email,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json("error");
  }
});

app.listen(8000, () => {
  console.log("Server Running On Port 8000");
});
