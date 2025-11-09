import { Routes, Route, Link } from "react-router-dom";
import Register from "./components/Register";
import Login from "./components/Login";

export default function App() {
  return (
    <div className="container mt-5">
      <nav className="mb-4">
        <Link to="/register" className="btn btn-outline-pink me-2">
          Đăng ký
        </Link>
        <Link to="/login" className="btn btn-outline-secondary">
          Đăng nhập
        </Link>
      </nav>

      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  );
}
