import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

export default function Profile() {
    const [profile, setProfile] = useState(null);
    const [password, setPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");

    useEffect(() => {
        api.get("/users/profile-data").then((res) => {
            setProfile(res.data.data.user);
        });
    }, []);

    const changePassword = async (e) => {
        e.preventDefault();
        try {
            const res = await api.patch("/users/change-password", {
                password,
                newPassword,
            });
            console.log("change", res.data);
            if (res.data.data?.token) {
                localStorage.setItem("token", res.data.data.token);
            }
            setPassword("");
            setNewPassword("");
            alert("Password changed");
        } catch (err) {
            console.log(err.response?.data);
            alert(err.response?.data?.message || "Something went wrong");
        }
    };

    if (!profile) return <p>Loading...</p>;

    return (
        <div>
            <h1>Profile</h1>
            <p>Name: {profile.name}</p>
            <p>Email: {profile.email}</p>

            <h2>Change Password</h2>
            <form onSubmit={changePassword}>
                <input
                    type="password"
                    placeholder="Current password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <input
                    type="password"
                    placeholder="New password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                />
                <button type="submit">Change</button>
                <button
                    onClick={() => {
                        localStorage.removeItem("token");
                        window.location.href = "/login";
                    }}
                >
                    Logout
                </button>
            </form>

            <Link to="/">Back to Home</Link>
        </div>
    );
}