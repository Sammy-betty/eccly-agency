import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MediaLibrary from './MediaLibrary';
import BulkPdfExport from './BulkPdfExport';
import Calendar from './Calendar';
import ActivityLog from './ActivityLog';
import Automation from './Automation';
import TicketPipeLog from './TicketPipeLog';

const UtilsRouter: React.FC = () => {
  return (
    <Routes>
      <Route path="/media" element={<MediaLibrary />} />
      <Route path="/pdf" element={<BulkPdfExport />} />
      <Route path="/calendar" element={<Calendar />} />
      <Route path="/activity" element={<ActivityLog />} />
      <Route path="/automation" element={<Automation />} />
      <Route path="/ticket-pipe" element={<TicketPipeLog />} />
    </Routes>
  );
};

export default UtilsRouter;
