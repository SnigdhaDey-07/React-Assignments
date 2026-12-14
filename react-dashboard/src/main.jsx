import React from "react";
import ReactDOM from "react-dom/client";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import App from "./App";
import "./index.css";
import "./App.css";

const theme = createTheme({
  palette: {
    primary: { main: "#7555E8" },
    secondary: { main: "#31B9A5" },
    background: { default: "#F7F7FB", paper: "#FFFFFF" }
  },
  typography: {
    fontFamily: "'DM Sans', sans-serif"
  }
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </React.StrictMode>
);