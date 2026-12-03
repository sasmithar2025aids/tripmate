import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../components/formschema/api";
import { jwtDecode } from "jwt-decode";
import "../App.css";

function AdminLogin() {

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

                    localStorage.setItem("token", response.data.token);

                    alert("Admin Login successful");

                    navigate("/admindashboard", {
                        state: response.data.user
                    });

                } else {
                    alert("Access denied. Admin only");
                }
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

                <h2>Admin Login</h2>

                <form onSubmit={formsubmit}>

                    <input
                        type="email"
                        placeholder="Enter Admin Email"
                        required
                        name="email"
                        onChange={handlechange}
                    />

                    <input
                        type="password"
                        placeholder="Enter Admin Password"
                        required
                        name="password"
                        onChange={handlechange}
                    />

                    <button type="submit" className="login-btn">
                        Admin Login
                    </button>

                </form>

                <button
                    type="button"
                    className="register-btn"
                    onClick={() => navigate("/login")}
                >
                    Back to User Login
                </button>

            </div>
        </div>
    );
}

export default AdminLogin;