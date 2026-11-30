
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import API from "../components/formschema/api";
import "../App.css";

function Register() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const handleRegister = async (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            alert("Password do not match");
            return;
        }

        const userData = {
            name: name,
            email: email,
            password: password
        };

      try {
    const response = await API.post("api/users/register", userData);

    if (response.data.success === true) {
        console.log("Registration Successful");
        console.log(response.data);

        alert("Registration successful!");
        navigate("/login");
    } else {
        alert(response.data.message);
    }
}
catch (error) {
    console.log(error.response?.data);
    alert(error.response?.data?.message || "Registration failed");
}
    };

    return (
        <div className="register-page">
            <div className="register-card">

                <h1>TripMate</h1>

                <h2>User Registration</h2>

                <form onSubmit={handleRegister}>

                    <input
                        type="text"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />

                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Confirm your password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                    />

                    <button type="submit" className="register-btn">
                        Register
                    </button>

                </form>

                <p>Already have an account?</p>

                <button
                    className="register-login-btn"
                    onClick={() => navigate("/login")}
                >
                    Login
                </button>

            </div>
        </div>
    );
}

export default Register;