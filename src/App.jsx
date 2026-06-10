import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { LandingPage, Home, Dashboard, Analytics, Admin } from "./pages";
import "./App.css";
import { useState } from "react";
import { ProtectedRoute } from "./components/ProtectedRoute"; 
import Login from "./components/Login";
import Button from '@mui/material/Button';

const App = () => {
  const [user, setUser] = useState(null);

  const login = (user) => {
    setUser(user);
  };

  const logout = () => {
    setUser(null);
  };

  return (


    <BrowserRouter>
      <div className="div-nav">
        <Navigator />

        {user ? (
          <Button sx={{color: "white", borderColor: "white" }} variant="outlined" onClick={logout}>
              Logout
          </Button>
        ) : (
           <Login login={login} />
        )}


      </div>

      <Routes>
        <Route index element={<LandingPage />} />
        <Route path="/landing" element={<LandingPage />} />
        <Route element={<ProtectedRoute isAllowed={!!user}/>}>
          <Route path="/home" element={<Home/>} />
          <Route path="/dashboard" element={<Dashboard/>} />
        </Route>
        <Route path="/analytics" element={
          <ProtectedRoute isAllowed={!!user && user.roles.includes('analize')} redirectTo="/home">
            <Analytics />
          </ProtectedRoute>
        } />
        <Route path="/admin" element={
          <ProtectedRoute isAllowed={!!user && user.roles.includes('admin')} redirectTo="/home">
            <Admin />
          </ProtectedRoute>
        } />
      </Routes>

     

    </BrowserRouter>
  );
};

export const Navigator = () => {
  return (
    <nav>
      <ul>
        <li>
          <Link to="/landing">Landing</Link>
        </li>
        <li>
          <Link to="/home">Home</Link>
        </li>
        <li>
          <Link to="/dashboard">Dashboard</Link>
        </li>
        <li>
          <Link to="/analytics">Analytics</Link>
        </li>
        <li>
          <Link to="/admin">Admin</Link>
        </li>
      </ul>
    </nav>
  );
};
export default App;
