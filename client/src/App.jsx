import { BrowserRouter, Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard"
import Login from "./pages/Login"
import Transactions from "./pages/Transactions"
import Upload from "./pages/Upload"
import MainLayout from "./layouts/MainLayout";
import LandingPage from "./pages/LandingPage";
import ProtectedRoute from "./components/ProtectedRoute";
import {
  ToastContainer
} from "react-toastify";

import "react-toastify/dist/ReactToastify.css";
function App() {
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route element={<MainLayout />}>
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route path="/upload" element={
            <ProtectedRoute><Upload /></ProtectedRoute>} />
          <Route path="/transactions" element={<ProtectedRoute><Transactions /></ProtectedRoute>} />
        </Route>
      </Routes>
      </BrowserRouter>
        <ToastContainer
      position="top-right"
      autoClose={2500}
    />
    </>
   
  );
}

export default App