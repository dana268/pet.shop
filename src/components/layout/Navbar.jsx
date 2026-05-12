import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
} from "@mui/material";

import {
  Pets,
  ShoppingCart,
  Login,
  PersonAdd,
  Home,
  Storefront,
  Feedback,
} from "@mui/icons-material";

import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <AppBar position="sticky">
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Box display="flex" alignItems="center" gap={1}>
          <Pets />
          <Typography variant="h6" fontWeight="bold">
            Pet Shop
          </Typography>
        </Box>

        <Box display="flex" alignItems="center" gap={1}>
          <Button color="inherit" component={Link} to="/" startIcon={<Home />}>
            Home
          </Button>

          <Button color="inherit" component={Link} to="/products" startIcon={<Storefront />}>
            Products
          </Button>

          <Button color="inherit" component={Link} to="/pets" startIcon={<Pets />}>
            Pets
          </Button>

          <Button color="inherit" component={Link} to="/feedback" startIcon={<Feedback />}>
            Feedback
          </Button>

          <Button color="inherit" component={Link} to="/cart" startIcon={<ShoppingCart />}>
            Cart
          </Button>

          <Button color="inherit" component={Link} to="/login" startIcon={<Login />}>
            Login
          </Button>

          <Button color="inherit" component={Link} to="/register" startIcon={<PersonAdd />}>
            Register
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;