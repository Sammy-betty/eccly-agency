import { Routes, Route } from "react-router-dom";
import ProjectsDashboard from "./ProjectsDashboard";
import Tasks from "./Tasks";
import WorkspaceBookings from "./WorkspaceBookings";
import DeskMemberships from "./DeskMemberships";
import EventSpaces from "./EventSpaces";
import AccessControl from "./AccessControl";

export default function ProjectsRouter() {
  return (
    <Routes>
      <Route index element={<ProjectsDashboard />} />
      <Route path="tasks" element={<Tasks />} />
      <Route path="bookings" element={<WorkspaceBookings />} />
      <Route path="memberships" element={<DeskMemberships />} />
      <Route path="events" element={<EventSpaces />} />
      <Route path="access" element={<AccessControl />} />
    </Routes>
  );
}
