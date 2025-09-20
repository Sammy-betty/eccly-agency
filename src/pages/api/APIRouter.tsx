import React from 'react';
import { Routes, Route } from 'react-router-dom';
import APIManagement from './APIManagement';
import APIManual from './APIManual';
import APITesting from './APITesting';
import APIAnalytics from './APIAnalytics';
import APISecurity from './APISecurity';
import APIDocumentation from './APIDocumentation';

const APIRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<APIManagement />} />
      <Route path="/management" element={<APIManagement />} />
      <Route path="/manual" element={<APIManual />} />
      <Route path="/testing" element={<APITesting />} />
      <Route path="/analytics" element={<APIAnalytics />} />
      <Route path="/security" element={<APISecurity />} />
      <Route path="/documentation" element={<APIDocumentation />} />
    </Routes>
  );
};

export default APIRouter;
