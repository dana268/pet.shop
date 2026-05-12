import {
  Card,
  CardContent,
  Typography,
  Chip,
  Box,
} from "@mui/material";

const FeedbackCard = ({ feedback }) => {
  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="body1" mb={2}>
          {feedback.message}
        </Typography>

        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
        >
          <Typography variant="body2">
            User: {feedback.user?.name || "User"}
          </Typography>

          <Chip
            label={feedback.status}
            color={
              feedback.status === "approved"
                ? "success"
                : "warning"
            }
          />
        </Box>
      </CardContent>
    </Card>
  );
};

export default FeedbackCard;