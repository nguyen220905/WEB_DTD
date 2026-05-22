import React, { useState, useEffect, useRef } from "react";
import { AppBar, Toolbar, Typography, Grid, Button } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";

import "./styles.css";

function TopBar({ loggedInUser, onLogout }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [contextInfo, setContextInfo] = useState("");
  const fileInputRef = useRef(null);

  useEffect(() => {
    const path = location.pathname;
    const userMatch = path.match(/^\/users\/(.+)$/);
    const photosMatch = path.match(/^\/photos\/(.+)$/);

    if (userMatch) {
      const userId = userMatch[1];
      fetchModel(`http://localhost:3000/api/user/${userId}`)
        .then((user) =>
          setContextInfo(`${user.first_name} ${user.last_name}`)
        )
        .catch((err) => {
          console.error(err);
          setContextInfo("");
        });
    } else if (photosMatch) {
      const userId = photosMatch[1];
      fetchModel(`http://localhost:3000/api/user/${userId}`)
        .then((user) =>
          setContextInfo(`Photos of ${user.first_name} ${user.last_name}`)
        )
        .catch((err) => {
          console.error(err);
          setContextInfo("");
        });
    } else {
      setContextInfo("");
    }
  }, [location]);

  // Xử lý Logout
  const handleLogout = async () => {
    try {
      await fetch("http://localhost:3000/api/admin/logout", {
        method: "POST",
        credentials: "include",
      });
      onLogout();
      navigate("/");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  // Xử lý upload ảnh
  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("photo", file);

    try {
      const response = await fetch("http://localhost:3000/api/photo/new", {
        method: "POST",
        credentials: "include",
        body: formData,
      });

      if (response.ok) {
        alert("Photo uploaded successfully!");
        // Navigate đến trang photos của user hiện tại
        navigate(`/photos/${loggedInUser._id}`);
      }
    } catch (err) {
      console.error("Upload failed:", err);
    }

    // Reset input để có thể upload lại cùng file
    e.target.value = "";
  };

  return (
    <AppBar className="topbar-appBar" position="absolute">
      <Toolbar>
        <Grid container justifyContent="space-between" alignItems="center">
          <Typography variant="h5" color="inherit">
            Duy Anh
          </Typography>

          <Typography variant="h6" color="inherit">
            {contextInfo}
          </Typography>

          <div>
            {loggedInUser ? (
              <>
                <Typography variant="body1" component="span" sx={{ mr: 2 }}>
                  Hi {loggedInUser.first_name}
                </Typography>
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                />
                <Button
                  color="inherit"
                  onClick={() => fileInputRef.current.click()}
                  sx={{ mr: 1 }}
                >
                  Add Photo
                </Button>
                <Button color="inherit" onClick={handleLogout}>
                  Logout
                </Button>
              </>
            ) : (
              <Typography variant="body1" color="inherit">
                Please Login
              </Typography>
            )}
          </div>
        </Grid>
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;
