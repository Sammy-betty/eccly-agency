import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Overview from './Overview';
import LiveUpdates from './LiveUpdates';
import Collaboration from './Collaboration';
import EventArchitecture from './EventArchitecture';
import StorageCompliance from './StorageCompliance';

export default function RealtimeRouter() {
  return (
    <Routes>
      <Route path="/" element={<Overview />} />
      <Route path="/overview" element={<Overview />} />
      <Route path="/live" element={<LiveUpdates />} />
      <Route path="/collab" element={<Collaboration />} />
      <Route path="/events" element={<EventArchitecture />} />
      <Route path="/storage" element={<StorageCompliance />} />
    </Routes>
  );
}
