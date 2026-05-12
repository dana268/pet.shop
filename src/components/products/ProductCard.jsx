import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
} from "@mui/material";

import catFoodImage from "../../assets/images/cat-food.png";
import dogFoodImage from "../../assets/images/dog.jpg";
import petToyImage from "../../assets/images/pet-food.jpg";
const ProductCard = ({ product }) => {

  const getProductImage = () => {

    if (product.image === "rocky.jpg") {
      return catFoodImage;
    }

    if (product.image === "milo.jpg") {
      return dogFoodImage;
    }

    return petToyImage;
  };

  return (
    <Card>
      <CardMedia
        component="img"
        height="250"
        image={getProductImage()}
      />

      <CardContent>
        <Typography
          variant="h5"
          textAlign="center"
          fontWeight="bold"
        >
          {product.name}
        </Typography>

        <Typography textAlign="center" mt={2}>
          {product.description}
        </Typography>

        <Typography
          variant="h5"
          textAlign="center"
          mt={2}
        >
          ${product.price}
        </Typography>

        <Button
          fullWidth
          variant="contained"
          sx={{ mt: 2 }}
        >
          Add To Cart
        </Button>
      </CardContent>
    </Card>
  );
};

export default ProductCard;