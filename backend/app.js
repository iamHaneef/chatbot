import express from "express";
import cors from "cors";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "./mongo.js";

const JWT_SECRET = "my_super_secret_key";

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

    //bcrypt the password
    const hashedPassword = await bcrypt.hash(password, 10);
    console.log(hashedPassword);

    await User.create({
      username,
      email,
      password: hashedPassword,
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

    //compare the bcrypt password with user plain text password
    const isPasswordCorrect = await bcrypt.compare(
      password, // user pass
      existingUser.password, // hashed pass
    );

    if (!isPasswordCorrect) {
      return res.json("wrongpassword");
    }

    //Create JWT Token After Successful Login
    const token = jwt.sign(
      {
        userId: existingUser._id,
        email: existingUser.email,
      },
      JWT_SECRET,
      {
        expiresIn: "1h",
      },
    );

    console.log(token);

    return res.json({
      status: "exist",
      username: existingUser.username,
      email: existingUser.email,
      token,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json("error");
  }
});

app.listen(8000, () => {
  console.log("Server Running On Port 8000");
});
