import { Routes, Route } from "react-router-dom";
import SalesDashboard from "./SalesDashboard";
import Proposals from "./Proposals";
import Estimates from "./Estimates";
import Invoices from "./Invoices";
import Payments from "./Payments";
import CreditNotes from "./CreditNotes";
import Items from "./Items";
import Subscriptions from "./Subscriptions";
import Expenses from "./Expenses";
import Contracts from "./Contracts";

export default function SalesRouter() {
  return (
    <Routes>
      <Route index element={<SalesDashboard />} />
      <Route path="proposals" element={<Proposals />} />
      <Route path="estimates" element={<Estimates />} />
      <Route path="invoices" element={<Invoices />} />
      <Route path="payments" element={<Payments />} />
      <Route path="credit-notes" element={<CreditNotes />} />
      <Route path="items" element={<Items />} />
      <Route path="subscriptions" element={<Subscriptions />} />
      <Route path="expenses" element={<Expenses />} />
      <Route path="contracts" element={<Contracts />} />
    </Routes>
  );
}
