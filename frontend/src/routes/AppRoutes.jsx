import React from 'react';
import {BrowserRouter as Router, Route, Routes} from 'react-router-dom';
import Login from '../screens/Login.jsx';
// Import your Login and Register components
// import Login from '../pages/Login';
// import Register from '../pages/Register';

const AppRoutes = () => {
  return (
    <div>
      <Router>
        <Routes>
          <Route
            path="/"
            element={
              <h1 className="text-3xl font-bold underline">Hello world!</h1>
            }
          />
          <Route path="/login" element={<Login/>} />
          <Route path="/register" element={<>Register</>} />
          <Route path="*" element={<h1>404 Not Found</h1>} />
        </Routes>
      </Router>
    </div>
  );
};

export default AppRoutes;
