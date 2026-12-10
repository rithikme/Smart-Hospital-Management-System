import React from "react";
import PrescriptionList from "../components/PrescriptionList";

export default function Dashboard() {
  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Your Dashboard</h1>
      <PrescriptionList />
    </div>
  );
}
