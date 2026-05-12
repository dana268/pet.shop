import { useEffect, useState } from "react";

import {
  Box,
  Container,
  Grid,
  Typography,
} from "@mui/material";

import ProductCard from "../../components/products/ProductCard";

import { getProducts } from "../../services/productService";

const Products = () => {
  const [products, setProducts] = useState([]);

 const fetchProducts = async () => {
  try {
    const data = await getProducts();

    setProducts(data);
  } catch (error) {
    console.log(error);
  }
};

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <Container sx={{ py: 5 }}>
      <Typography
        variant="h3"
        mb={4}
        textAlign="center"
        fontWeight="bold"
      >
        Products
      </Typography>

      <Grid container spacing={4}>
        {products.map((product) => (
          <Grid
            item
            xs={12}
            sm={6}
            md={4}
            key={product._id}
          >
            <ProductCard product={product} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Products;