import express from "express";
import cors from "cors";
import User from "./mongo.js";

//just for check git

const app = express();

app.use(cors());
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
  res.send("Backend Running");
});

//REGISTER PAGE

app.post("/register", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.json("emptyfields");
  }

  try {
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.json("exist");
    }

    await User.create({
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
  const { email, password } = req.body;
  if (!email || !password) {
    return res.json("emptyfields");
  }

  try {
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.json("exist");
    }

    return res.json("notexist");
  } catch (error) {
    console.log(error);
    return res.status(500).json("error");
  }
});

app.listen(8000, () => {
  console.log("Server Running On Port 8000");
});
