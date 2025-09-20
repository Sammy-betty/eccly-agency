import { Routes, Route } from "react-router-dom";
import SupportDashboard from "./SupportDashboard";
import Mailbox from "./Mailbox";
import Support from "./Support";
import KnowledgeBase from "./KnowledgeBase";
import EmailTemplates from "./EmailTemplates";
import CustomEmailSMS from "./CustomEmailSMS";
import WhatsAppChat from "./WhatsAppChat";
import Announcements from "./Announcements";

export default function SupportRouter() {
  return (
    <Routes>
      <Route index element={<SupportDashboard />} />
      <Route path="mailbox" element={<Mailbox />} />
      <Route path="tickets" element={<Support />} />
      <Route path="kb" element={<KnowledgeBase />} />
      <Route path="templates" element={<CustomEmailSMS />} />
      <Route path="email-templates" element={<EmailTemplates />} />
      <Route path="whatsapp" element={<WhatsAppChat />} />
      <Route path="announcements" element={<Announcements />} />
    </Routes>
  );
}
