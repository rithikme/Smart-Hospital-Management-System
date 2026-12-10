import React, { useEffect, useState } from "react";
import axios from "axios";

export default function DoctorSchedule() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/api/doctors`)
      .then(res => setDoctors(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2 className="text-xl font-semibold mb-3">Doctor Availability</h2>
      <table className="w-full border">
        <thead>
          <tr className="bg-blue-100">
            <th className="p-2 border">Doctor</th>
            <th className="p-2 border">Day</th>
            <th className="p-2 border">Time</th>
          </tr>
        </thead>
        <tbody>
          {doctors.map(doc => (
            <tr key={doc.id}>
              <td className="p-2 border">{doc.name}</td>
              <td className="p-2 border">{doc.day_of_week}</td>
              <td className="p-2 border">{doc.start_time} - {doc.end_time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
