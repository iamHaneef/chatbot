import mongoose from "mongoose";

mongoose
  .connect("mongodb://localhost:27017/chatbot")
  .then(() => {
    console.log("MongoDB Connected");
    console.log("Connected DB:", mongoose.connection.name);
  })
  .catch((err) => {
    console.log(err);
  });

  const userSchema = new mongoose.Schema({
    username: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
  });

const User = mongoose.model("User", userSchema);
export default User;
