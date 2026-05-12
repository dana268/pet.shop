import { useEffect, useState } from "react";

import {
  Container,
  Grid,
  Typography,
} from "@mui/material";

import PetCard from "../../components/pets/PetCard";

import { getPets } from "../../services/petService";

const Pets = () => {

  const [pets, setPets] = useState([]);

  const fetchPets = async () => {
    try {

      const data = await getPets();

      setPets(data);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchPets();
  }, []);

  return (
    <Container sx={{ py: 5 }}>

      <Typography
        variant="h3"
        textAlign="center"
        mb={5}
        fontWeight="bold"
      >
        Pets For Adoption
      </Typography>

      <Grid container spacing={4}>

        {pets.map((pet) => (
          <Grid
            item
            xs={12}
            sm={6}
            md={4}
            key={pet._id}
          >
            <PetCard pet={pet} />
          </Grid>
        ))}

      </Grid>

    </Container>
  );
};

export default Pets;