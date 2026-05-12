import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#6D4C41",
    },
    secondary: {
      main: "#FFB74D",
    },
    background: {
      default: "#FFF8F0",
    },
  },
  typography: {
    fontFamily: "Arial, sans-serif",
  },
});

export default theme;