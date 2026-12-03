import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../components/formschema/api";
import { jwtDecode } from "jwt-decode";
import "../App.css";

function Login() {

    const [logindata, setLogindata] = useState({
        email: "",
        password: ""
    });

    const navigate = useNavigate();

    function handlechange(e) {
        e.preventDefault();

        setLogindata({
            ...logindata,
            [e.target.name]: e.target.value
        });
    }

    const formsubmit = async(e) => {
        e.preventDefault();

        try {
            const response = await API.post("/api/users/login", logindata);

            if(response.data.success === true) {

                const decode = jwtDecode(response.data.token);

                if(decode.role === "admin") {
                    alert("Please use Admin Login");
                    return;
                }

                localStorage.setItem("token", response.data.token);

                alert("Login successful");

                navigate("/dashboard", {
                    state: response.data.user
                });
            }

        } catch(error) {
            if(error.response) {
                console.log(error.response.data);
                alert(error.response.data.message);
            } else {
                console.log(error.message);
            }
        }
    };

    return (
        <div className="login-page">
            <div className="login-card">

                <h1>TripMate</h1>
                <h2>Login</h2>

                <form onSubmit={formsubmit}>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        required
                        name="email"
                        onChange={handlechange}
                    />

                    <input
                        type="password"
                        placeholder="Enter your password"
                        required
                        name="password"
                        onChange={handlechange}
                    />

                    <button type="submit" className="login-btn">
                        Sign In
                    </button>

                </form>

                <p>
                    Don't have an account?
                    <button
                        type="button"
                        className="register-btn"
                        onClick={() => navigate("/register")}
                    >
                        Register
                    </button>
                </p>

                <p className="admin-text">Are you an Admin?</p>

                <button
                    type="button"
                    className="admin-btn"
                    onClick={() => navigate("/adminlogin")}
                >
                    Admin Login
                </button>

                <p className="project-title">
                    Travel Planning & Group Trip Management
                </p>

            </div>
        </div>
    );
}

export default Login;