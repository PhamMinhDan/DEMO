import { Routes, Route } from 'react-router-dom';
import ControlledLoginForm from './components/ControlledLoginForm';
import UncontrolledLoginForm from './components/UncontrolledLoginForm';
import './App.css';
import Home from './components/Home';

function App() {
  return (
    <div className="app-container">
      <h1>Demo Form Đăng Nhập</h1>
      <Routes>
        <Route
          path="/"
          element={
            <div className="form-container">
              <div className="form-section">
                <h2>Controlled Form</h2>
                <ControlledLoginForm />
              </div>
              <div className="form-section">
                <h2>Uncontrolled Form</h2>
                <UncontrolledLoginForm />
              </div>
            </div>
          }
        />
        <Route path="/home" element={<Home />} />
      </Routes>
    </div>
  );
}

export default App;