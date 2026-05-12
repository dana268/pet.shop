import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
} from "@mui/material";

import lunaImage from "../../assets/images/luna.jpg";
import rockyImage from "../../assets/images/rocky.jpg";
import miloImage from "../../assets/images/milo.jpg";

const PetCard = ({ pet }) => {

  const getPetImage = () => {

  if (pet.name === "Luna") {
    return lunaImage;
  }

  if (pet.name === "Rocky") {
    return rockyImage;
  }

  return miloImage;
};
  return (
    <Card>

      <CardMedia
        component="img"
        height="250"
        image={getPetImage()}
      />

      <CardContent>

        <Typography
          variant="h5"
          textAlign="center"
          fontWeight="bold"
        >
          {pet.name}
        </Typography>

        <Typography
          textAlign="center"
          mt={1}
        >
          Type: {pet.type}
        </Typography>

        <Typography
          textAlign="center"
          mt={1}
        >
          Age: {pet.age}
        </Typography>

        <Typography
          textAlign="center"
          mt={2}
        >
          {pet.description}
        </Typography>

        <Button
          fullWidth
          variant="contained"
          sx={{ mt: 3 }}
        >
          Adopt
        </Button>

      </CardContent>
    </Card>
  );
};

export default PetCard;