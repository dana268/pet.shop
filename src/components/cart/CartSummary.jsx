import { Paper, Typography } from "@mui/material";

const CartSummary = ({ cart }) => {
  const totalPrice = cart?.items?.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" fontWeight="bold" mb={2}>
        Cart Summary
      </Typography>

      <Typography variant="h6">
        Total: ${totalPrice || 0}
      </Typography>
    </Paper>
  );
};

export default CartSummary;