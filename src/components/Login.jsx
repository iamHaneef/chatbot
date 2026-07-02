import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const history = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault(); //default

    // Perform login logic here (e.g., API call)

    try {
      await axios
        .post("http://localhost:8000/login", {
          email,
          password,
        })
        .then((res) => {
          console.log(res.data);
          if (res.data == "emptyfields") {
            alert("Please fill all fields");
          } else if (res.data == "invalidemail") {
            alert("Please enter a valid email");
          } else if (res.data == "wrongpassword") {
            alert("Wrong Password");
          } else if (res.data.status === "exist") {
            localStorage.setItem("username", res.data.username);
            localStorage.setItem("email", res.data.email);
            localStorage.setItem("token", res.data.token);

            history("/chat", {
              state: {
                username: res.data.username,
                email: res.data.email,
              },
            });
          } else if (res.data == "notexist") {
            alert("User not registered");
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
    <div className="login-page">
      <div className="login-header"></div>

      <div className="login-main">
        <div className="login-hero"></div>

        <div className="login-card-wrapper">
          <div className="box">
            {/* <img src={require('../images/user.png')} className="old" alt="User Icon" /> */}

            <h1>Login Here</h1>
            <form action="POST">
              <p>Email</p>
              <input
                type="email"
                // value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                }}
                placeholder="Enter Email"
              />

              <p>Password</p>
              <input
                type="password"
                // value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
                placeholder="Enter Password"
              />
              <br />

              <br />
              <input type="submit" className="last" onClick={handleSubmit} />
              <br />
              <br />
              <Link to="/register">Register for a new account?</Link>
            </form>
          </div>
        </div>
      </div>

      <div className="login-footer"></div>
    </div>
  );
};

export default Login;
