import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function AdminLogin() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    function handleLogin(e) {
        e.preventDefault();

        console.log("Admin Email:", email);

        navigate("/admindashboard");
    }

    return (
        <>
            <div className="login-page">
                <div className="login-card">

                    <h1>TripMate</h1>

                    <h2>Admin Login</h2>

                    <form onSubmit={handleLogin}>

                        <input
                            type="email"
                            placeholder="Enter Admin Email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <input
                            type="password"
                            placeholder="Enter Admin Password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        <button type="submit" className="login-btn">
                            Admin Login
                        </button>

                    </form>

                    <button
                        className="register-btn"
                        onClick={() => navigate("/login")}
                    >
                        Back to User Login
                    </button>

                </div>
            </div>
        </>
    );
}

export default AdminLogin;