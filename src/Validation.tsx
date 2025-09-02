import { z } from "zod";
import { useState } from "react";

const schema = z.object({
  username: z.string().min(3, "Too Short"),
  email: z.string().email("Invalid email"),
});
export default function Validation() {
  const [form, setForm] = useState({ username: "", email: "" });
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.sucess) {
      console.log(result.error.format());
      setErrors(result.error.format());
    } else {
      alert("form submitted");
    }
  };

  const ErrorStyle = {
    color: "red",
  };
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={form.username}
        onChange={(e) => setForm({ ...form, username: e.target.value })}
        placeholder="Username"
      />
      {errors.username && (
        <p style={ErrorStyle}>{errors.username._errors[0]}</p>
      )}

      <input
        type="email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        placeholder="Email"
      />
      {errors.email && <p style={ErrorStyle}>{errors.email._errors[0]}</p>}

      <button type="submit">Submit</button>
    </form>
  );
}
