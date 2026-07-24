import "dotenv/config";
import express from "express";
import cors from "cors";
import axios from "axios";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "./models/User.js";
import Conversation from "./models/Conversation.js";

const JWT_SECRET = "my_super_secret_key";

// we just verify the token if there is no token then declare it as Unauth user and stop the chat.
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json("No Token");
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    req.user = decoded;

    next();
  } catch (error) {
    return res.status(401).json("Invalid Token");
  }
};

const app = express();

app.use(cors());
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
  res.send("Backend Running");
});

//for cron job server continuous running at backend
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "AI Assistant Backend",
    timestamp: new Date().toISOString(),
  });
});

//REGISTER PAGE

app.post("/register", async (req, res) => {
  console.log(req.body);
  const username = req.body.username?.trim();
  const email = req.body.email?.trim();
  const password = req.body.password?.trim();
  const confirmPassword = req.body.confirmPassword?.trim();

  if (!username || !email || !password || !confirmPassword) {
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

  if (password !== confirmPassword) {
    console.log({
      password,
      confirmPassword,
      equal: password === confirmPassword,
    });
    return res.json("passwordnotmatch");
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

// verify the token in postman by /verify url
app.get("/verify", verifyToken, (req, res) => {
  return res.json({
    message: "Token Valid",
    user: req.user,
  });
});

//backend for handle n8n
app.post("/chat", verifyToken, async (req, res) => {
  const { session_id, message } = req.body;

  //for make a call to conversation schema to add session id with message
  const userId = req.user.userId;

  let conversation = await Conversation.findOne({
    userId,
    sessionId: session_id,
  });

  if (!conversation) {
    conversation = await Conversation.create({
      userId,
      sessionId: session_id,
      title: "New Chat",
      messages: [],
    });
  }

  //set the chat title name for every unique chats
  if (conversation.title === "New Chat" && conversation.messages.length === 0) {
    conversation.title = message;
  }

  //Now we push the message into the conversation schema:

  conversation.messages.push({
    role: "user",
    text: message,
  });

  await conversation.save();

  try {
    console.log("Calling:", process.env.N8N_WEBHOOK_URL);

    const response = await axios.post(process.env.N8N_WEBHOOK_URL, {
      session_id,
      message,
    });

    console.log("Returned:", response.data);

    const botReply = response.data.output || "🤖 (No reply from n8n)";

    conversation.messages.push({
      role: "bot",
      text: botReply,
    });

    await conversation.save();

    console.log("Bot reply saved");

    return res.json(response.data);
  } catch (error) {
    console.error("========== CHAT ERROR ==========");

    console.error("Message:", error.message);

    if (error.response) {
      console.error("Response Status:", error.response.status);
      console.error("Response Data:", error.response.data);
    }

    if (error.request) {
      console.error("Request exists but no response received");
    }

    console.error(error.stack);

    return res.status(500).json({
      error: "Unable to connect to n8n",
    });
  }
});

//backend to run the current messages after refresh the browser
app.get("/conversation/:sessionId", verifyToken, async (req, res) => {
  const userId = req.user.userId;
  const { sessionId } = req.params;

  try {
    const conversation = await Conversation.findOne({
      userId,
      sessionId,
    });

    if (!conversation) {
      return res.json({
        messages: [],
      });
    }

    return res.json({
      messages: conversation.messages,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      error: "Failed to load conversation",
    });
  }
});

//Backend API to List Conversations
app.get("/conversations", verifyToken, async (req, res) => {
  const userId = req.user.userId;

  try {
    const conversations = await Conversation.find({ userId })
      .select("title sessionId updatedAt")
      .sort({ updatedAt: -1 });

    return res.json({
      conversations,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      error: "Failed to load conversations",
    });
  }
});

// Backend API to Delete a Conversation
app.delete("/conversation/:sessionId", verifyToken, async (req, res) => {
  const userId = req.user.userId; //The backend determines ownership from the JWT.
  const { sessionId } = req.params;

  try {
    const result = await Conversation.findOneAndDelete({
      userId,
      sessionId,
    });

    if (!result) {
      return res.status(404).json({
        error: "Conversation not found",
      });
    }

    return res.json({
      message: "Conversation deleted successfully",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      error: "Failed to delete conversation",
    });
  }
});

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`Server Running On Port ${PORT}`);
});
