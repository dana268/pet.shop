import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
} from "@mui/material";

import { useState } from "react";
import { toast } from "react-toastify";

const Feedback = () => {
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    if (!message) {
      toast.error("Please enter your feedback");
      return;
    }

    toast.success("Feedback submitted successfully!");
    setMessage("");
  };

  return (
    <Box p={3}>
      <Paper
        elevation={3}
        sx={{
          p: 4,
          maxWidth: 600,
          margin: "auto",
          borderRadius: 3,
        }}
      >
        <Typography
          variant="h4"
          mb={3}
          fontWeight="bold"
          textAlign="center"
        >
          Feedback Page
        </Typography>

        <TextField
          label="Write your feedback"
          multiline
          rows={5}
          fullWidth
          value={message}
          onChange={(e) =>
            setMessage(e.target.value)
          }
        />

        <Button
          variant="contained"
          fullWidth
          sx={{ mt: 3 }}
          onClick={handleSubmit}
        >
          Submit Feedback
        </Button>
      </Paper>
    </Box>
  );
};

export default Feedback;