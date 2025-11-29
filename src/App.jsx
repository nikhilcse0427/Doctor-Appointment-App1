import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { useContext, useEffect } from 'react';
import Footer from './component/Footer';
import NavBar from './component/NavBar';
import About from './pages/About';
import Appointment from './pages/Appointment';
import Doctors from './pages/Doctors';
import Home from './pages/Home';
import Login from './pages/Login';
import MyProfile from './pages/MyProfile';
import Contact from './pages/Contact';
import Register from './pages/Register';
import PrivateRoute from './pages/PrivateRoute';
import { AuthContext } from './context/AuthContext';
import PaymentPage from './pages/PaymentPage';

function App() {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const isAuthPath = location.pathname === '/login' || location.pathname === '/register';

  useEffect(() => {
    if (!loading && !user && !isAuthPath) {
      navigate('/login', { replace: true });
    }
  }, [loading, user, isAuthPath, navigate]);

  if (loading) {
    return <div style={{ padding: 24 }}>Loading...</div>;
  }

  return (
    <div className="mx-16 sm:max-[10%]">
      {user && !isAuthPath ? <NavBar /> : null}
      {user ? (
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/doctors/:speciality" element={<Doctors />} />
          <Route path="/appointment/:docId" element={<Appointment />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/myProfile" element={<MyProfile />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      ) : (
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Login />} />
        </Routes>
      )}
      {user && !isAuthPath ? <Footer /> : null}
    </div>
  );
}

export default App;