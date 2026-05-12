import { useState } from "react";

import {
  Box,
  Button,
  TextField,
  Typography,
} from "@mui/material";

const ProductForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
    stock: "",
    category: "",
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
        Add New Product
      </Typography>

      <TextField
        fullWidth
        label="Product Name"
        name="name"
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
        type="number"
        label="Price"
        name="price"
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
        fullWidth
        type="number"
        label="Stock"
        name="stock"
        margin="normal"
        onChange={handleChange}
      />

      <TextField
        fullWidth
        label="Category ID"
        name="category"
        margin="normal"
        onChange={handleChange}
      />

      <Button
        type="submit"
        variant="contained"
        sx={{ mt: 2 }}
      >
        Save Product
      </Button>
    </Box>
  );
};

export default ProductForm;