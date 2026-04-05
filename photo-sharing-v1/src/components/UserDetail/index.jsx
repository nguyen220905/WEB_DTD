import React, { useState, useEffect } from "react";
import { Typography, Button } from "@mui/material";
import { Link, useParams } from "react-router-dom";

import "./styles.css";
import fetchModel from "../../lib/fetchModelData";

/**
 * Define UserDetail, a React component of Project 4.
 */
function UserDetail() {
    const { userId } = useParams();
    const [user, setUser] = useState(null);

    useEffect(() => {
        fetchModel(`/user/${userId}`)
            .then((data) => setUser(data))
            .catch((err) => console.error("Error fetching user detail:", err));
    }, [userId]);

    if (!user) {
        return <Typography variant="body1">Loading...</Typography>;
    }

    return (
        <div className="user-detail">
          <Typography variant="h4" gutterBottom>
            {user.first_name} {user.last_name}
          </Typography>
          <Typography variant="subtitle1" color="textSecondary" gutterBottom>
            {user.occupation} &bull; {user.location}
          </Typography>
          <Typography variant="body1" paragraph>
            {user.description}
          </Typography>
          
          <Button variant="contained" color="primary" component={Link} to={`/photos/${user._id}`}>
            View Photos
          </Button>
        </div>
    );
}

export default UserDetail;
