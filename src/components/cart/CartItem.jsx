import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
} from "@mui/material";

const CartItem = ({ item, onRemove }) => {
  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
        >
          <Box>
            <Typography variant="h6">
              {item.product.name}
            </Typography>

            <Typography>
              Price: ${item.product.price}
            </Typography>

            <Typography>
              Quantity: {item.quantity}
            </Typography>
          </Box>

          <Button
            variant="contained"
            color="error"
            onClick={() =>
              onRemove(item.product._id)
            }
          >
            Remove
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default CartItem;