import React, { useEffect } from "react";
import { Card, Typography } from "@mui/material";

import "./styles.css";
import { useParams } from "react-router-dom";
import models from "../../modelData/models";

function UserPhotos({ setTitle }) {
  const { userId } = useParams();
  const photos = models.photoOfUserModel(userId);
  const user = models.userModel(userId);
  useEffect(
    () => setTitle(`Photos of ${user.first_name} ${user.last_name}`),
    [userId],
  );
  return (
    <>
      {photos.map((photo) => (
        <Card sx={{ maxWidth: 700, mx: "auto", mb: 3, p: 2 }}>
          <img
            style={{
              width: "100%",
              display: "block",
            }}
            key={photo._id}
            src={require(`../../images/${photo.file_name}`)}
            alt={photo.file_name}
          />
          <Typography sx={{ mt: 1, color: "gray" }}>
            {photo.date_time}
          </Typography>
          {photo.comments ? (
            photo.comments.map((comment) => (
              <Typography
                sx={{
                  mt: 1,
                  p: 1,
                  backgroundColor: "#f5f5f5",
                }}
              >
                {comment.comment}
              </Typography>
            ))
          ) : (
            <Typography
              sx={{
                mt: 1,
                p: 1,
                backgroundColor: "#f5f5f5",
              }}
            >
              No comment
            </Typography>
          )}
        </Card>
      ))}
    </>
  );
}

export default UserPhotos;
