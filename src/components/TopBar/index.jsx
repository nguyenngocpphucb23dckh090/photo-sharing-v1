import React from "react";
import {
  AppBar,
  Box,
  Checkbox,
  FormControlLabel,
  Toolbar,
  Typography,
} from "@mui/material";

import "./styles.css";

function TopBar({ title }) {
  return (
    <AppBar className="topbar-appBar" position="absolute">
      <Toolbar sx={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr" }}>
        <Box sx={{ display: "flex", justifyContent: "flex-start" }}>
          <Typography variant="h5" color="inherit">
            Nguyễn Ngọc Phúc
          </Typography>
        </Box>
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Typography variant="h5" color="inherit">
            {title}
          </Typography>
        </Box>
        <FormControlLabel
          sx={{ display: "flex", justifyContent: "flex-end" }}
          control={<Checkbox sx={{ color: "white" }}></Checkbox>}
          label={
            <Typography variant="h5" color="inherit">
              This is the TopBar component
            </Typography>
          }
        />
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;
