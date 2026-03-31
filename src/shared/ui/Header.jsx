import React from "react";
import { AppBar, Toolbar, Typography, IconButton } from "@mui/material";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { useDispatch, useSelector } from "react-redux";

import { selectTheme, setThemeMode } from "../../features/slices/themeSlice";

const Header = () => {
  const dispatch = useDispatch();
  const { mode } = useSelector(selectTheme);

  const toggleMode = () => {
    dispatch(setThemeMode(mode === "light" ? "dark" : "light"));
  };

  return (
    <AppBar
      position="static"
      color="transparent"
      elevation={0}
      className="border-b border-slate-800"
    >
      <Toolbar className="flex justify-between">
        <Typography variant="h6">React Boilerplate Dashboard</Typography>
        <IconButton color="inherit" onClick={toggleMode}>
          {mode === "light" ? <DarkModeIcon /> : <LightModeIcon />}
        </IconButton>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
