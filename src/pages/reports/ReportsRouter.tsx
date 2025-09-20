import { Routes, Route } from "react-router-dom";
import SalesReport from "./SalesReport";
import ExpensesReport from "./ExpensesReport";
import ExpensesVsIncomeReport from "./ExpensesVsIncomeReport";
import LeadsReport from "./LeadsReport";
import TimesheetsReport from "./TimesheetsReport";
import KBPerformanceReport from "./KBPerformanceReport";

export default function ReportsRouter() {
  return (
    <Routes>
      <Route path="sales" element={<SalesReport />} />
      <Route path="expenses" element={<ExpensesReport />} />
      <Route path="expenses-vs-income" element={<ExpensesVsIncomeReport />} />
      <Route path="leads" element={<LeadsReport />} />
      <Route path="timesheets" element={<TimesheetsReport />} />
      <Route path="kb-performance" element={<KBPerformanceReport />} />
      <Route path="" element={<SalesReport />} />
    </Routes>
  );
}
