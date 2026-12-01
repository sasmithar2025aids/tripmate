import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../components/formschema/api";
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
                alert("Login successful");
                navigate("/dashboard", {state: response.data.message});
            }

        } catch(error) {
            console.log(error);
        }
    }
    return (
        <>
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

                    <p>Don't have an account?</p>

                    <button
                        className="register-btn"
                        onClick={() => navigate("/register")}
                    >
                        Register
                    </button>
                    <p className="admin-text">Are you an Admin?</p>
                    <button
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
        </>
    );
}

export default Login;