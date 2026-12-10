import React, { useState } from "react";
import axios from "axios";

export default function BookingForm() {
  const [form, setForm] = useState({ doctor_id: "", date: "", time: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post(`${import.meta.env.VITE_API_URL}/api/appointments`, form);
    alert("Appointment booked successfully!");
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded bg-white shadow">
      <h2 className="text-lg font-semibold mb-3">Book Appointment</h2>
      <input
        type="text"
        name="doctor_id"
        placeholder="Doctor ID"
        value={form.doctor_id}
        onChange={handleChange}
        className="border p-2 w-full mb-2"
      />
      <input
        type="date"
        name="date"
        value={form.date}
        onChange={handleChange}
        className="border p-2 w-full mb-2"
      />
      <input
        type="time"
        name="time"
        value={form.time}
        onChange={handleChange}
        className="border p-2 w-full mb-2"
      />
      <button className="bg-blue-600 text-white px-4 py-2 rounded">
        Book
      </button>
    </form>
  );
}
