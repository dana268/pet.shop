import { useState } from "react";

import {
  Box,
  Button,
  TextField,
  Typography,
} from "@mui/material";

const FeedbackForm = ({ onSubmit }) => {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({ message });

    setMessage("");
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{ mb: 4 }}
    >
      <Typography
        variant="h5"
        mb={2}
      >
        Send Feedback
      </Typography>

      <TextField
        fullWidth
        multiline
        rows={4}
        label="Your Feedback"
        value={message}
        onChange={(e) =>
          setMessage(e.target.value)
        }
        sx={{ mb: 2 }}
      />

      <Button
        type="submit"
        variant="contained"
      >
        Submit
      </Button>
    </Box>
  );
};

export default FeedbackForm;