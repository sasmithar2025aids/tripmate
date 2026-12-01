import { useState } from "react";
import { useEffect } from "react";
import API from "../../components/formschema/api";

function Admindashboard() {
    const [userdata, setUserdata] = useState([]);

    useEffect(() => {
        const getdata = async () => {
            try {
                const response = await API.get("/api/users/getusers");

                if(response.data.success === true) {
                    setUserdata(response.data.data);
                } else {
                    console.log(response.data.message);
                }
            } catch(error) {
                console.error(error.response?.data);
            }
        };

        getdata();
    }, []);

    return (
        <div>
            <h1>TripMate Admin Dashboard</h1>

            <h2>Registered Users</h2>

            <table>
                <thead>
                    <tr>
                        <th>S.no</th>
                        <th>User ID</th>
                        <th>Name</th>
                        <th>Email</th>
                    </tr>
                </thead>

                <tbody>
                    {userdata.map((user, index) => (
                        <tr key={user._id}>
                            <td>{index + 1}</td>
                            <td>{user._id}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Admindashboard;