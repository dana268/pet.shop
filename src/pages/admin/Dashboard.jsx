import {
  Box,
  Typography,
  Grid,
  Paper,
} from "@mui/material";

const Dashboard = () => {
  return (
    <Box p={3}>
      <Typography
        variant="h4"
        mb={4}
        fontWeight="bold"
      >
        Admin Dashboard
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Paper
            elevation={3}
            sx={{
              p: 3,
              textAlign: "center",
            }}
          >
            <Typography variant="h6">
              Products
            </Typography>

            <Typography variant="h4">
              0
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper
            elevation={3}
            sx={{
              p: 3,
              textAlign: "center",
            }}
          >
            <Typography variant="h6">
              Users
            </Typography>

            <Typography variant="h4">
              0
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper
            elevation={3}
            sx={{
              p: 3,
              textAlign: "center",
            }}
          >
            <Typography variant="h6">
              Feedbacks
            </Typography>

            <Typography variant="h4">
              0
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;