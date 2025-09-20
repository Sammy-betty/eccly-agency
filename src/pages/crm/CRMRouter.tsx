import { Routes, Route } from "react-router-dom";
import CRMDashboard from "./CRMDashboard";
import Deals from "./Deals";
import Contacts from "./Contacts";
import Companies from "./Companies";
import LeadManagement from "./LeadManagement";
import Management from "./Management";
import Campaigns from "./Campaigns";
import Automations from "./Automations";
import Analytics from "./Analytics";
import SearchQuickAdd from "./SearchQuickAdd";

export default function CRMRouter() {
  return (
    <Routes>
      <Route index element={<CRMDashboard />} />
      <Route path="deals" element={<Deals />} />
      <Route path="contacts" element={<Contacts />} />
      <Route path="companies" element={<Companies />} />
      <Route path="leads" element={<LeadManagement />} />
      <Route path="management" element={<Management />} />
      <Route path="campaigns" element={<Campaigns />} />
      <Route path="automations" element={<Automations />} />
      <Route path="analytics" element={<Analytics />} />
      <Route path="search" element={<SearchQuickAdd />} />
    </Routes>
  );
}
