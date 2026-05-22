import React, { useEffect, useState } from "react";
import { Typography, Divider, TextField, Button } from "@mui/material";
import { Link, useParams } from "react-router-dom";

import "./styles.css";
import fetchModel from "../../lib/fetchModelData";

function UserPhotos() {
  const { userId } = useParams();
  const [photos, setPhotos] = useState([]);
  const [commentTexts, setCommentTexts] = useState({});

  const loadPhotos = () => {
    fetchModel(`http://localhost:3000/api/photo/photosOfUser/${userId}`)
      .then((data) => {
        setPhotos(data);
      })
      .catch((err) => {
        console.error("Error fetching user photos:", err);
      });
  };

  useEffect(() => {
    loadPhotos();
  }, [userId]);

  const handleAddComment = async (photoId) => {
    const text = commentTexts[photoId];
    if (!text || text.trim() === "") return;

    try {
      const response = await fetch(
        `http://localhost:3000/api/photo/commentsOfPhoto/${photoId}`,
        {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ comment: text }),
        }
      );

      if (response.ok) {
        // Xóa ô input
        setCommentTexts((prev) => ({ ...prev, [photoId]: "" }));
        // Tải lại photos để hiển thị comment mới
        loadPhotos();
      }
    } catch (err) {
      console.error("Failed to add comment:", err);
    }
  };

  return (
    <div>
      <Typography variant="h5" gutterBottom>
        User Photos
      </Typography>

      {photos.map((photo) => (
        <div key={photo._id} style={{ marginBottom: "24px" }}>
          <img
            src={`http://localhost:3000/images/${photo.file_name}`}
            alt={photo.file_name}
            style={{ maxWidth: "100%", height: "auto" }}
          />

          <Typography variant="body2" color="textSecondary">
            {photo.date_time}
          </Typography>

          <Typography variant="subtitle1" sx={{ mt: 1 }}>
            Comments
          </Typography>

          {photo.comments && photo.comments.length > 0 ? (
            photo.comments.map((comment) => (
              <div key={comment._id} style={{ marginBottom: "10px" }}>
                <Typography variant="body2">
                  <Link to={`/users/${comment.user?._id}`}>
                    {comment.user
                      ? `${comment.user.first_name} ${comment.user.last_name}`
                      : "Unknown User"}
                  </Link>
                  : {comment.comment}
                </Typography>
                <Typography variant="caption" color="textSecondary">
                  {comment.date_time}
                </Typography>
              </div>
            ))
          ) : (
            <Typography variant="body2">No comments</Typography>
          )}

          {/* Form thêm comment */}
          <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
            <TextField
              label="Add a comment"
              size="small"
              value={commentTexts[photo._id] || ""}
              onChange={(e) =>
                setCommentTexts((prev) => ({
                  ...prev,
                  [photo._id]: e.target.value,
                }))
              }
              fullWidth
            />
            <Button
              variant="contained"
              size="small"
              onClick={() => handleAddComment(photo._id)}
            >
              Post
            </Button>
          </div>

          <Divider sx={{ mt: 2 }} />
        </div>
      ))}
    </div>
  );
}

export default UserPhotos;
