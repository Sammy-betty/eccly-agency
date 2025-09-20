import { Routes, Route } from "react-router-dom";
import AffiliatesDashboard from "./AffiliatesDashboard";
import AffiliatesList from "./AffiliatesList";
import AffiliateGroups from "./AffiliateGroups";
import Referrals from "./Referrals";
import Commissions from "./Commissions";
import Payouts from "./Payouts";
import AffiliateSettings from "./AffiliateSettings";

export default function AffiliatesRouter() {
  return (
    <Routes>
      <Route index element={<AffiliatesDashboard />} />
      <Route path="list" element={<AffiliatesList />} />
      <Route path="groups" element={<AffiliateGroups />} />
      <Route path="referrals" element={<Referrals />} />
      <Route path="commissions" element={<Commissions />} />
      <Route path="payouts" element={<Payouts />} />
      <Route path="settings" element={<AffiliateSettings />} />
    </Routes>
  );
}
