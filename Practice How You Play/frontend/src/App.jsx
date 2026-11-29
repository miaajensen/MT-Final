import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import CalendarPage from "./pages/CalendarPage";

import "./App.css";

function App() {
  return (
    <div className="app-layout">

      <Sidebar />

      <main className="main-content">
        <Header />

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/calendar" element={<CalendarPage />} />
        </Routes>

      </main>

    </div>
  );
}

export default App;
