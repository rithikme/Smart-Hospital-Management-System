import React, { useEffect, useState } from "react";
import axios from "axios";

export default function PrescriptionList() {
  const [prescriptions, setPrescriptions] = useState([]);

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/api/prescriptions`)
      .then(res => setPrescriptions(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2 className="text-lg font-semibold mb-2">Your Prescriptions</h2>
      <ul className="list-disc pl-4">
        {prescriptions.map(p => (
          <li key={p.id}>
            <a href={p.prescription_file} target="_blank" className="text-blue-600 underline">
              {p.created_at}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
