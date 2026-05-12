import { useState } from "react";

import {
  Box,
  Button,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";

const PetForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    name: "",
    type: "",
    age: "",
    description: "",
    image: "",
    adoptionStatus: "available",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit(formData);
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
    >
      <Typography
        variant="h5"
        mb={3}
      >
        Add New Pet
      </Typography>

      <TextField
        fullWidth
        label="Pet Name"
        name="name"
        margin="normal"
        onChange={handleChange}
      />

      <TextField
        fullWidth
        label="Type"
        name="type"
        margin="normal"
        onChange={handleChange}
      />

      <TextField
        fullWidth
        type="number"
        label="Age"
        name="age"
        margin="normal"
        onChange={handleChange}
      />

      <TextField
        fullWidth
        multiline
        rows={4}
        label="Description"
        name="description"
        margin="normal"
        onChange={handleChange}
      />

      <TextField
        fullWidth
        label="Image URL"
        name="image"
        margin="normal"
        onChange={handleChange}
      />

      <TextField
        select
        fullWidth
        label="Status"
        name="adoptionStatus"
        margin="normal"
        value={formData.adoptionStatus}
        onChange={handleChange}
      >
        <MenuItem value="available">
          Available
        </MenuItem>

        <MenuItem value="adopted">
          Adopted
        </MenuItem>
      </TextField>

      <Button
        type="submit"
        variant="contained"
        sx={{ mt: 2 }}
      >
        Save Pet
      </Button>
    </Box>
  );
};

export default PetForm;