import React, { useState, useEffect } from "react";
import { AppBar, Toolbar, Typography, Grid } from "@mui/material";
import { useLocation } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";

import "./styles.css";

/**
 * Define TopBar, a React component of Project 4.
 */
function TopBar () {
    const location = useLocation();
    const [contextInfo, setContextInfo] = useState("");

    useEffect(() => {
        const path = location.pathname;
        const userMatch = path.match(/^\/users\/(.+)$/);
        const photosMatch = path.match(/^\/photos\/(.+)$/);

        if (userMatch) {
            const userId = userMatch[1];
            fetchModel(`/user/${userId}`)
              .then(user => setContextInfo(`${user.first_name} ${user.last_name}`))
              .catch(err => console.error(err));
        } else if (photosMatch) {
            const userId = photosMatch[1];
            fetchModel(`/user/${userId}`)
              .then(user => setContextInfo(`Photos of ${user.first_name} ${user.last_name}`))
              .catch(err => console.error(err));
        } else {
            setContextInfo("");
        }
    }, [location]);

    return (
      <AppBar className="topbar-appBar" position="absolute">
        <Toolbar>
          <Grid container justifyContent="space-between" alignItems="center">
            <Typography variant="h5" color="inherit">
              Duyan
            </Typography>
            <Typography variant="h5" color="inherit">
              {contextInfo}
            </Typography>
          </Grid>
        </Toolbar>
      </AppBar>
    );
}

export default TopBar;
