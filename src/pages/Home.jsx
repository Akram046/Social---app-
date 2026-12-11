import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function Home() {
    const [posts, setPosts] = useState([]);
    const [body, setBody] = useState("");

    async function getPosts() {
        try {
            const res = await api.get("/posts/feed");
            setPosts(res.data.data.posts);
        } catch (err) {
            console.log(err.response?.data);
        }
    }

    useEffect(() => {
        getPosts();
    }, []);

    async function handleCreate(e) {
        e.preventDefault();
        try {
            const formData = new FormData();
            formData.append("body", body);
            await api.post("/posts", formData);
            setBody("");
            getPosts();
        } catch (err) {
            console.log(err.response?.data);
            alert(err.response?.data?.message || "Something went wrong");
        }
    }

    async function handleDelete(id) {
        try {
            await api.delete(`/posts/${id}`);
            getPosts();
        } catch (err) {
            alert(err.response?.data?.message || "Something went wrong");
        }
    }

    async function handleEdit(post) {
        const newBody = prompt("Edit your post", post.body);
        if (!newBody) return;
        try {
            const formData = new FormData();
            formData.append("body", newBody);
            await api.put(`/posts/${post._id}`, formData);
            getPosts();
        } catch (err) {
            console.log(err.response?.data);
            alert(err.response?.data?.message || "Something went wrong");
        }
    }

    return (
        <div>
            <h1>Home</h1>
            <Link to="/profile">My Profile</Link>
            <form onSubmit={handleCreate}>
                <input
                    placeholder="What's on your mind?"
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                />
                <button type="submit">Post</button>
            </form>
            {posts.map((post) => (
                <div key={post._id}>
                    <h3>{post.user?.name}</h3>
                    <Link to={`/posts/${post._id}`}>View details</Link>
                    <p>{post.body}</p>
                    <button onClick={() => handleEdit(post)}>Edit</button>
                    <button onClick={() => handleDelete(post._id)}>Delete</button>
                </div>
            ))}
        </div>
    );
}

export default Home;
/*
ana msh 3arfa ana 3wza eh
*/