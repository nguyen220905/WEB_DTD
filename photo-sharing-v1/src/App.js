import './App.css';

import React, { useState } from "react";
import { Grid, Typography, Paper } from "@mui/material";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";

import TopBar from "./components/TopBar";
import UserDetail from "./components/UserDetail";
import UserList from "./components/UserList";
import UserPhotos from "./components/UserPhotos";
import LoginRegister from "./components/LoginResgister";

const App = () => {
  const [loggedInUser, setLoggedInUser] = useState(null);

  const handleLogout = () => {
    setLoggedInUser(null);
  };

  return (
    <Router>
      <div>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TopBar loggedInUser={loggedInUser} onLogout={handleLogout} />
          </Grid>
          <div className="main-topbar-buffer" />
          <Grid item sm={3}>
            <Paper className="main-grid-item">
              {loggedInUser ? <UserList /> : null}
            </Paper>
          </Grid>
          <Grid item sm={9}>
            <Paper className="main-grid-item">
              <Routes>
                {loggedInUser ? (
                  <>
                    <Route
                      path="/users/:userId"
                      element={<UserDetail />}
                    />
                    <Route
                      path="/photos/:userId"
                      element={<UserPhotos />}
                    />
                    <Route path="/users" element={<UserList />} />
                    <Route path="*" element={<Navigate to={`/users/${loggedInUser._id}`} />} />
                  </>
                ) : (
                  <Route
                    path="*"
                    element={<LoginRegister onLogin={setLoggedInUser} />}
                  />
                )}
              </Routes>
            </Paper>
          </Grid>
        </Grid>
      </div>
    </Router>
  );
};

export default App;
