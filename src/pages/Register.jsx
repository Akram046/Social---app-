import { useState } from "react";
import api from "../services/api";
function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    username: "",
    password: "",
    rePassword: "",
    gender: "female",
    dateOfBirth: "",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

 async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await api.post("/users/signup", form);
      console.log(res.data);
      alert("Account created");
    } catch (err) {
      console.log(err.response?.data);
      alert(err.response?.data?.message || "Something went wrong");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Register</h1>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <input name="username" placeholder="Username" value={form.username} onChange={handleChange} />
      <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} />
      <input name="rePassword" type="password" placeholder="Confirm password" value={form.rePassword} onChange={handleChange} />
      <select name="gender" value={form.gender} onChange={handleChange}>
        <option value="female">Female</option>
        <option value="male">Male</option>
      </select>
      <input name="dateOfBirth" type="date" value={form.dateOfBirth} onChange={handleChange} />
      <button type="submit">Register</button>
    </form>
  );
}

export default Register;