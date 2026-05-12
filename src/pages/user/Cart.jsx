import {
  Box,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Button,
  Grid,
} from "@mui/material";

import dogImage from "../../assets/images/dog.jpg";

const Cart = () => {
  return (
    <Box p={4}>
      <Typography
        variant="h4"
        mb={4}
        fontWeight="bold"
        textAlign="center"
      >
        Shopping Cart
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardMedia
              component="img"
              height="250"
              image={dogImage}
            />

            <CardContent>
              <Typography
                variant="h5"
                fontWeight="bold"
              >
                Golden Dog
              </Typography>

              <Typography mt={2}>
                Price: $250
              </Typography>

              <Button
                variant="contained"
                color="error"
                sx={{ mt: 3 }}
              >
                Remove
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Cart;