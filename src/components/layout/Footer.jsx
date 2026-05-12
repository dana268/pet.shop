import {
  Box,
  Typography,
} from "@mui/material";

const Footer = () => {
  return (
    <Box
      sx={{
        backgroundColor: "#6D4C41",
        color: "white",
        textAlign: "center",
        p: 2,
        mt: 5,
      }}
    >
      <Typography>
        © 2026 Pet Shop & Adoption System
      </Typography>
    </Box>
  );
};

export default Footer;