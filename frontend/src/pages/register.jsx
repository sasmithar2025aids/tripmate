import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { registerSchema } from "../components/formschema/registerschema";
import { useNavigate } from "react-router-dom";
import API from "../components/formschema/api";
import "../App.css";

function Register() {
    const navigate = useNavigate();

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(registerSchema)
    });

    const onSubmit = async (data) => {
        console.log(data);

        if (data.password !== data.confirmPassword) {
            alert("Password do not match");
            return;
        }

        try {
            const response = await API.post("api/users/register", data);

            if (response.data.success === true) {
                alert("Registration successful");
                navigate("/login", { state: data });
            } else {
                console.log(response.data);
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
                <form onSubmit={handleSubmit(onSubmit)}>
                    <input
                        type="text"placeholder="Enter your name"
                        {...register("name")}
                    />
                    <p>{errors.name?.message}</p>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        {...register("email")}
                    />
                    <p>{errors.email?.message}</p>

                    <input
                        type="password"
                        placeholder="Enter your password"
                        {...register("password")}
                    />
                    <p>{errors.password?.message}</p>

                    <input
                        type="password"
                        placeholder="Confirm your password"
                        {...register("confirmPassword")}
                    />
                    
                    <p>{errors.confirmPassword?.message}</p>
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