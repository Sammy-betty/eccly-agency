import { Routes, Route } from "react-router-dom";
import HRDashboard from "./HRDashboard";
import Staff from "./Staff";
import Contracts from "./Contracts";
import Insurance from "./Insurance";
import Shifts from "./Shifts";
import Salary from "./Salary";
import HRSettings from "./HRSettings";

export default function HRRouter() {
  return (
    <Routes>
      <Route index element={<HRDashboard />} />
      <Route path="staff" element={<Staff />} />
      <Route path="contracts" element={<Contracts />} />
      <Route path="insurance" element={<Insurance />} />
      <Route path="shifts" element={<Shifts />} />
      <Route path="salary" element={<Salary />} />
      <Route path="settings" element={<HRSettings />} />
    </Routes>
  );
}
