import { Routes, Route } from "react-router-dom";
import ServicesDashboard from "./ServicesDashboard";
import PodcastStudio from "./PodcastStudio";
import WebDevelopment from "./WebDevelopment";
import GraphicDesign from "./GraphicDesign";
import HostingDomains from "./HostingDomains";
import DigitalAdvisory from "./DigitalAdvisory";
import TrainingCourses from "./TrainingCourses";
import Marketing from "./Marketing";

export default function ServicesRouter() {
  return (
    <Routes>
      <Route index element={<ServicesDashboard />} />
      <Route path="podcast" element={<PodcastStudio />} />
      <Route path="web" element={<WebDevelopment />} />
      <Route path="design" element={<GraphicDesign />} />
      <Route path="hosting" element={<HostingDomains />} />
      <Route path="advisory" element={<DigitalAdvisory />} />
      <Route path="training" element={<TrainingCourses />} />
      <Route path="marketing" element={<Marketing />} />
    </Routes>
  );
}
