import {
  Box,
  Button,
  Container,
  Grid,
  Typography,
  Card,
  CardContent,
  CardMedia,
} from "@mui/material";

import heroImage from "../../assets/images/dog.jpg";
import catImage from "../../assets/images/cat-food.png";
import dogImage from "../../assets/images/dog.jpg";

const Home = () => {
  return (
    <>
      {/* Hero Section */}

      <Box
        sx={{
          height: "90vh",
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Box
          sx={{
            backgroundColor: "rgba(0,0,0,0.5)",
            p: 5,
            borderRadius: 3,
            textAlign: "center",
            color: "white",
          }}
        >
          <Typography
            variant="h2"
            fontWeight="bold"
            mb={2}
          >
            Pet Shop & Adoption
          </Typography>

          <Typography variant="h6" mb={3}>
            Find your favorite pets and products
          </Typography>

          <Button
            variant="contained"
            size="large"
          >
            Explore Now
          </Button>
        </Box>
      </Box>

      {/* Pets Section */}

      <Container sx={{ py: 8 }}>
        <Typography
          variant="h4"
          textAlign="center"
          mb={5}
          fontWeight="bold"
        >
          Popular Pets
        </Typography>

        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardMedia
                component="img"
                height="300"
                image={catImage}
              />

              <CardContent>
                <Typography
                  variant="h5"
                  fontWeight="bold"
                >
                  Cats
                </Typography>

                <Typography mt={2}>
                  Friendly and cute cats available
                  for adoption.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardMedia
                component="img"
                height="300"
                image={dogImage}
              />

              <CardContent>
                <Typography
                  variant="h5"
                  fontWeight="bold"
                >
                  Dogs
                </Typography>

                <Typography mt={2}>
                  Lovely dogs waiting for a new home.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </>
  );
};

export default Home;