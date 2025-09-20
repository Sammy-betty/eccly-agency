import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Staff from './Staff';
import Customers from './Customers';
import Support from './Support';
import Leads from './Leads';
import Finance from './Finance';
import Contracts from './Contracts';
import Estimates from './Estimates';
import Modules from './Modules';
import EmailBuilder from './EmailBuilder';
import EmailTemplates from './EmailTemplates';
import CustomFields from './CustomFields';
import GDPR from './GDPR';
import Roles from './Roles';
import Settings from './Settings';
import Help from './Help';

const SetupRouter: React.FC = () => {
  return (
    <Routes>
      <Route path="/staff" element={<Staff />} />
      <Route path="/customers" element={<Customers />} />
      <Route path="/support" element={<Support />} />
      <Route path="/leads" element={<Leads />} />
      <Route path="/finance" element={<Finance />} />
      <Route path="/contracts" element={<Contracts />} />
      <Route path="/estimates" element={<Estimates />} />
      <Route path="/modules" element={<Modules />} />
      <Route path="/email-builder" element={<EmailBuilder />} />
      <Route path="/email-templates" element={<EmailTemplates />} />
      <Route path="/custom-fields" element={<CustomFields />} />
      <Route path="/gdpr" element={<GDPR />} />
      <Route path="/roles" element={<Roles />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/help" element={<Help />} />
    </Routes>
  );
};

export default SetupRouter;
