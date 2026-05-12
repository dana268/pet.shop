import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Paper,
} from "@mui/material";

const Register = () => {
  return (
    <Container maxWidth="sm">
      <Paper
        elevation={3}
        sx={{
          p: 5,
          mt: 8,
          borderRadius: 3,
        }}
      >
        <Typography
          variant="h4"
          textAlign="center"
          mb={4}
          fontWeight="bold"
        >
          Register
        </Typography>

        <Box
          component="form"
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 3,
          }}
        >
          <TextField
            label="Full Name"
            variant="outlined"
            fullWidth
          />

          <TextField
            label="Email"
            type="email"
            variant="outlined"
            fullWidth
          />

          <TextField
            label="Password"
            type="password"
            variant="outlined"
            fullWidth
          />

          <Button
            variant="contained"
            size="large"
          >
            Create Account
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default Register;