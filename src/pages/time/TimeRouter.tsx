import { Routes, Route } from "react-router-dom";
import Clock from "./Clock";
import Activity from "./Activity";
import Analytics from "./Analytics";
import Shifts from "./Shifts";
import Compliance from "./Compliance";

export default function TimeRouter() {
  return (
    <Routes>
      <Route path="clock" element={<Clock />} />
      <Route path="activity" element={<Activity />} />
      <Route path="analytics" element={<Analytics />} />
      <Route path="shifts" element={<Shifts />} />
      <Route path="compliance" element={<Compliance />} />
      <Route path="" element={<Clock />} />
    </Routes>
  );
}
