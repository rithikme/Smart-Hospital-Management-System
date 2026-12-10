import React from "react";
import DoctorSchedule from "../components/DoctorSchedule";
import BookingForm from "../components/BookingForm";

export default function Home() {
  return (
    <div>
      <DoctorSchedule />
      <div className="mt-6">
        <BookingForm />
      </div>
    </div>
  );
}
