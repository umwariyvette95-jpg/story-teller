import { Routes, Route } from "react-router-dom";
import Navbar from "./pages/Navbar";
import AddStory from "./pages/AddStory";
import EditStory from "./pages/EditStory";
import StoryList from "./pages/StoryList";
import StoryDetails from "./pages/StoryDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import VerifyOtp from "./pages/VerifyOtp";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />
      <Routes>
        <Route path="/" element={<StoryList />} />
        <Route
          path="/add-story"
          element={
            <ProtectedRoute>
              <AddStory />
            </ProtectedRoute>
          }
        />
        <Route
          path="/edit-story/:id"
          element={
            <ProtectedRoute>
              <EditStory />
            </ProtectedRoute>
          }
        />
        <Route path="/story/:id" element={<StoryDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
      </Routes>
    </div>
  );
}

export default App;
