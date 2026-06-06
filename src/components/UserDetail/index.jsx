import React, { useEffect } from "react";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Typography,
} from "@mui/material";

import "./styles.css";
import { Link, useParams } from "react-router-dom";
import models from "../../modelData/models";

function UserDetail({ setTitle }) {
  const { userId } = useParams();
  const user = models.userModel(userId);
  useEffect(() => setTitle(`${user.first_name} ${user.last_name}`), [userId]);
  return (
    <Card
      sx={{
        maxWidth: 500,
        mx: "auto",
        mt: 2,
        p: 1,
      }}
    >
      <CardContent>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            mb: 2,
          }}
        >
          <Avatar sx={{ bgcolor: "#1976d2" }}>{user.first_name[0]}</Avatar>
          <Typography variant="h6">
            {user.first_name} {user.last_name}
          </Typography>
        </Box>
        <Box>
          <Typography variant="body1">Location: {user.location}</Typography>
          <Typography variant="body1">Occupation: {user.occupation}</Typography>
          <Typography variant="body1">
            Description: {user.description}
          </Typography>
        </Box>
        <Button
          variant="contained"
          fullWidth
          sx={{ bgcolor: "#1976d2", color: "white" }}
          component={Link}
          to={`/photos/${userId}`}
        >
          Photos of {user.first_name} {user.last_name}
        </Button>
      </CardContent>
    </Card>
  );
}

export default UserDetail;
