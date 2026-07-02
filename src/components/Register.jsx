import { useState } from "react";
import axios from "axios"; //POST LOCALHOST
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const history = useNavigate();
  //  const [error, setError] = useState('');
  //const [name, setName] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      await axios
        .post("http://localhost:8000/register", {
          username,
          email,
          password,
          confirmPassword,
        })
        .then((res) => {
          if (res.data == "emptyfields") {
            alert("Please fill all fields");
          } else if (res.data == "shortusername") {
            alert("Username must be at least 3 characters");
          } else if (res.data == "longusername") {
            alert("Username cannot exceed 20 characters");
          } else if (res.data == "invalidusername") {
            alert("Username can contain only letters, numbers and underscore");
          } else if (res.data == "invalidemail") {
            alert("Please enter a valid email");
          } else if (res.data == "shortpassword") {
            alert("Password must be at least 6 characters");
          } else if (res.data == "passwordnotmatch") {
            alert("Passwords do not match");
          } else if (res.data == "exist") {
            alert("User already registered");
          } else if (res.data == "notexist") {
            history("/");
          }
        })

        .catch((e) => {
          alert("wrong details");
          console.log(e);
        });
    } catch (e) {
      console.log(e);
    }
  }

  return (
    <div className="box">
      <form action="POST">
        {/* <img src={`${process.env.PUBLIC_URL}/images/user.png`} className="old" alt="User" /> */}
        <h1>Register Here</h1>
        <p>Username</p>
        <input
          type="text" //value={username}
          onChange={(e) => {
            setUsername(e.target.value);
          }}
          placeholder="Enter Username"
        />
        <p>Email</p>
        <input
          type="email"
          //value={email}
          onChange={(e) => {
            setEmail(e.target.value);
          }}
          placeholder="Enter Email"
        />
        <p>Password</p>
        <input
          type="password"
          //value={password}
          onChange={(e) => {
            setPassword(e.target.value);
          }}
          placeholder="Enter Password"
        />
        <p>Confirm Password</p>
        <input
          type="password"
          onChange={(e) => {
            setConfirmPassword(e.target.value);
          }}
          placeholder="Confirm Password"
        />
        <br />
        <br />
        <input
          type="submit"
          value="Register"
          className="last"
          onClick={handleSubmit}
        />
        <br />
        <Link to="/">existing user, login?</Link>
      </form>
    </div>
  );
}

export default Register;
