import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Box,
} from "@mui/material";

const ProductCard = ({
  product,
  onAddToCart,
}) => {
  return (
    <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        component="img"
        height="220"
        image={product.image}
        alt={product.name}
      />

      <CardContent>
        <Typography
          gutterBottom
          variant="h5"
        >
          {product.name}
        </Typography>

        <Typography variant="body2">
          {product.description}
        </Typography>

        <Typography
          variant="h6"
          mt={2}
        >
          ${product.price}
        </Typography>

        <Box mt={2}>
          <Button
            variant="contained"
            fullWidth
            onClick={() =>
              onAddToCart(product._id)
            }
          >
            Add To Cart
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default ProductCard;