import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import ConverterApp from "./Pages/ConverterApp";
import Github from "./Pages/Github";
import ProtectRoute from "./components/ProtectRoute";
import Navbar from "./components/Navbar";
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/github" element={<Github />} />

          {/* Protected Route */}
          <Route element={<ProtectRoute />}>
            <Route path="/converterapp" element={<ConverterApp />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
