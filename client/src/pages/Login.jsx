import { useState } from "react";

import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../api/axios";

import "../styles/Login.css";

function Login() {

  const navigate = useNavigate();

  const [isSignUp, setIsSignUp] =
    useState(false);

  const [loginData, setLoginData] =
    useState({
      email: "",
      password: "",
    });

  const [signupData, setSignupData] =
    useState({
      username: "",
      email: "",
      password: "",
    });

  // LOGIN
  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      const response = await api.post(
         "http://localhost:3000/api/auth/login",
        {
          username: loginData.email,
          password: loginData.password,
        }
      );

      console.log(response.data);

      if (response.data.success) {

        localStorage.setItem(
          "user_id",
          response.data.userId
        );

        toast.success("Login successful!");

        navigate("/dashboard");

      }

    } catch (error) {

      console.error(
        "Login Error:",
        error
      );

      toast.error("Login failed");

    }
  };

  // REGISTER
  const handleRegister = async (e) => {

    e.preventDefault();

    try {

      const response = await api.post(
          "http://localhost:3000/api/auth/register",
        signupData
      );

      console.log(response.data);

      if (response.data.success) {

        toast.success(
          "Registration successful!"
        );

        setIsSignUp(false);

      }

    } catch (error) {

      console.error(
        "Register Error:",
        error
      );

      toast.error("Registration failed");

    }
  };

  return (

    <div
      className={
        isSignUp
          ? "container right-panel-active"
          : "container"
      }
    >

      {/* SIGN UP */}

      <div className="form-container sign-up-container">

        <form onSubmit={handleRegister}>

          <h1>Create Account</h1>

          <input
            type="text"
            placeholder="Username"
            value={signupData.username}
            onChange={(e) =>
              setSignupData({
                ...signupData,
                username:
                  e.target.value
              })
            }
          />

          <input
            type="email"
            placeholder="Email"
            value={signupData.email}
            onChange={(e) =>
              setSignupData({
                ...signupData,
                email:
                  e.target.value
              })
            }
          />

          <input
            type="password"
            placeholder="Password"
            value={signupData.password}
            onChange={(e) =>
              setSignupData({
                ...signupData,
                password:
                  e.target.value
              })
            }
          />

          <button type="submit">
            Sign Up
          </button>

        </form>

      </div>

      {/* SIGN IN */}

      <div className="form-container sign-in-container">

        <form onSubmit={handleLogin}>

          <h1>Sign In</h1>

          <input
            type="email"
            placeholder="Email"
            value={loginData.email}
            onChange={(e) =>
              setLoginData({
                ...loginData,
                email:
                  e.target.value
              })
            }
          />

          <input
            type="password"
            placeholder="Password"
            value={loginData.password}
            onChange={(e) =>
              setLoginData({
                ...loginData,
                password:
                  e.target.value
              })
            }
          />

          <button type="submit">
            Sign In
          </button>

        </form>

      </div>

      {/* OVERLAY */}

      <div className="overlay-container">

        <div className="overlay">

          <div className="overlay-panel overlay-left">

            <h1>Welcome Back!</h1>

            <p>
              Login with your account
            </p>

            <button
              className="ghost"
              onClick={() =>
                setIsSignUp(false)
              }
            >
              Sign In
            </button>

          </div>

          <div className="overlay-panel overlay-right">

            <h1>Hello, Friend!</h1>

            <p>
              Create your account and
              start tracking your
              budget
            </p>

            <button
              className="ghost"
              onClick={() =>
                setIsSignUp(true)
              }
            >
              Sign Up
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;