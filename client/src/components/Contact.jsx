import { useState } from "react";
import axios from "axios";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/contact", form);

      alert("Message Sent Successfully!");

      setForm({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error(error);
      alert("Error sending message");
    }
  };

  return (
    <section
      id="contact"
      className="min-h-screen bg-slate-900 text-white flex justify-center items-center"
    >
      <form
        onSubmit={handleSubmit}
        className="bg-slate-800 p-8 rounded-xl w-full max-w-lg"
      >
        <h2 className="text-4xl font-bold text-cyan-400 mb-6">
          Contact Me
        </h2>

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          className="w-full p-3 mb-4 rounded bg-slate-700"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          className="w-full p-3 mb-4 rounded bg-slate-700"
          value={form.email}
          onChange={handleChange}
          required
        />

        <textarea
          name="message"
          placeholder="Your Message"
          rows="5"
          className="w-full p-3 mb-4 rounded bg-slate-700"
          value={form.message}
          onChange={handleChange}
          required
        />

        <button
          type="submit"
          className="bg-cyan-500 px-6 py-3 rounded-lg hover:bg-cyan-600"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}

export default Contact;