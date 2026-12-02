import { useNavigate } from "react-router-dom";

function Admindashboard() {

    const navigate = useNavigate();

    return (
        <div>
            <h1>TripMate Admin Dashboard</h1>

            <button onClick={() => navigate("/manageusers")}>
                Manage Users
            </button>

            <button onClick={() => navigate("/managetrips")}>
                Manage Trips
            </button>

            <button onClick={() => navigate("/reports")}>
                Reports
            </button>
        </div>
    );
}

export default Admindashboard;