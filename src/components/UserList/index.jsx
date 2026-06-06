import React from "react";
import {
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Typography,
} from "@mui/material";

import "./styles.css";
import models from "../../modelData/models";
import { Link } from "react-router-dom";

function UserList() {
  const users = models.userListModel();
  return (
    <div>
      <Typography variant="h5" color="#1976d2" sx={{ p: 2 }}>
        Users
      </Typography>
      <List component="nav">
        {users.map((user) => (
          <React.Fragment>
            <ListItemButton component={Link} to={`/users/${user._id}`}>
              <ListItemText primary={`${user.first_name} ${user.last_name}`} />
            </ListItemButton>
            <Divider />
          </React.Fragment>
        ))}
      </List>
    </div>
  );
}

export default UserList;
