import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MasterPage from "./pages/MasterPage";
import ChatPage from "./pages/agentic-ai";

function App() {
  return (
    <Router>
      <Routes>
        {/* This is your home/landing page */}
        <Route path="/" element={<MasterPage />} />
        
        {/* This is your AI Chat page */}
        <Route path="/chat" element={<ChatPage />} />
      </Routes>
    </Router>
  );
}

export default App;