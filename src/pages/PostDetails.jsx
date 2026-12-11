import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

export default function PostDetails() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [content, setContent] = useState("");

  const loadComments = async () => {
    const res = await api.get("/posts/" + id + "/comments");
    setComments(res.data.data.comments);
  };

  useEffect(() => {
    api.get("/posts/" + id).then((res) => {
      setPost(res.data.data.post);
    });
    loadComments();
  }, [id]);

  const addComment = async (e) => {
    e.preventDefault();
    await api.post("/posts/" + id + "/comments", { content });
    setContent("");
    loadComments();
  };

  const deleteComment = async (commentId) => {
    await api.delete("/posts/" + id + "/comments/" + commentId);
    loadComments();
  };

  const editComment = async (c) => {
    const newContent = prompt("Edit comment", c.content);
    if (!newContent) return;
    await api.put("/posts/" + id + "/comments/" + c._id, {
      content: newContent,
    });
    loadComments();
  };

  if (!post) return <p>Loading...</p>;

  return (
    <div>
      <h1>Post Details</h1>
      <h3>{post.user?.name}</h3>
      <p>{post.body}</p>

      <h2>Comments</h2>
      <form onSubmit={addComment}>
        <input
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write a comment"
        />
        <button type="submit">Add</button>
      </form>

      {comments.map((c) => (
        <div key={c._id}>
          <p>{c.content}</p>
          <button onClick={() => deleteComment(c._id)}>Delete</button>
          <button onClick={() => editComment(c)}>Edit</button>
        </div>
      ))}
    </div>
  );
}