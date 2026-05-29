import React, { useEffect, useState } from "react";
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
    fetchModel(`http://localhost:8081/api/user/${userId}`)
      .then((data) => {
        setUser(data);
      })
      .catch((err) => {
        console.error("Error fetching user detail:", err);
      });
  }, [userId]);

  if (!user) {
    return <Typography variant="body1">Loading...</Typography>;
  }

  return (
    <div>
      <Typography variant="h5">
        {user.first_name} {user.last_name}
      </Typography>
      <Typography variant="body1">
        Location: {user.location}
      </Typography>
      <Typography variant="body1">
        Description: {user.description}
      </Typography>
      <Typography variant="body1">
        Occupation: {user.occupation}
      </Typography>

      <Button
        variant="contained"
        component={Link}
        to={`/photos/${user._id}`}
        sx={{ mt: 2 }}
      >
        View Photos
      </Button>
    </div>
  );
}

export default UserDetail;