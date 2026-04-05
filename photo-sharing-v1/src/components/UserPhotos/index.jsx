import React, { useState, useEffect } from "react";
import { 
  Typography, 
  Grid, 
  Card, 
  CardMedia, 
  CardContent,
  CardHeader,
  List,
  ListItem,
  ListItemText,
  Divider
} from "@mui/material";
import { Link, useParams } from "react-router-dom";

import "./styles.css";
import fetchModel from "../../lib/fetchModelData";

/**
 * Define UserPhotos, a React component of Project 4.
 */
function UserPhotos () {
    const { userId } = useParams();
    const [photos, setPhotos] = useState([]);

    useEffect(() => {
        fetchModel(`/photosOfUser/${userId}`)
            .then((data) => setPhotos(data))
            .catch((err) => console.error("Error fetching user photos:", err));
    }, [userId]);

    if (!photos) {
        return <Typography variant="body1">Loading photos...</Typography>;
    }

    return (
        <div className="user-photos">
          <Typography variant="h5" gutterBottom>
            Photos
          </Typography>
          <Grid container spacing={3}>
            {photos.map((photo) => (
              <Grid item xs={12} key={photo._id}>
                <Card>
                  <CardHeader 
                    title={`Posted on ${new Date(photo.date_time).toLocaleString()}`}
                  />
                  <CardMedia
                    component="img"
                    image={`/images/${photo.file_name}`}
                    alt="User photo"
                  />
                  <CardContent>
                    <Typography variant="h6">Comments</Typography>
                    <List>
                      {photo.comments && photo.comments.map((comment, index) => (
                        <React.Fragment key={comment._id}>
                          <ListItem alignItems="flex-start">
                            <ListItemText
                              primary={
                                <Typography variant="subtitle2">
                                  <Link to={`/users/${comment.user._id}`}>
                                    {comment.user.first_name} {comment.user.last_name}
                                  </Link>
                                  <span style={{ color: "gray", fontSize: "0.85em", marginLeft: '10px' }}>
                                    {new Date(comment.date_time).toLocaleString()}
                                  </span>
                                </Typography>
                              }
                              secondary={
                                <Typography variant="body2" color="textPrimary">
                                  {comment.comment}
                                </Typography>
                              }
                            />
                          </ListItem>
                          {index < photo.comments.length - 1 && <Divider />}
                        </React.Fragment>
                      ))}
                      {(!photo.comments || photo.comments.length === 0) && (
                        <Typography variant="body2" color="textSecondary">
                          No comments yet.
                        </Typography>
                      )}
                    </List>
                  </CardContent>
                </Card>
              </Grid>
            ))}
            {photos.length === 0 && (
              <Grid item xs={12}>
                <Typography variant="body1">This user has no photos.</Typography>
              </Grid>
            )}
          </Grid>
        </div>
    );
}

export default UserPhotos;
