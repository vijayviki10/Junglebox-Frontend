import { useEffect, useState } from "react";
import { Card, CardContent, Typography, Box, Button } from "@mui/material";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 🔹 Fetch cart items
  useEffect(() => {
    const fetchCart = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/cart/user123");
        


        if (!res.ok) throw new Error("Failed to fetch cart");

        const data = await res.json();
        setCartItems(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load cart");
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, []);

  // 🔹 Remove item
  const handleRemove = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/cart/remove/${id}`, {
        method: "DELETE"
      });

      // safer state update
      setCartItems((prev) => prev.filter((item) => item._id !== id));

    } catch (err) {
      console.error(err);
      alert("Failed to remove item");
    }
  };

  // 🔹 Total calculation
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // ================= UI =================

  if (loading) {
    return <Typography sx={{ p: 3 }}>Loading...</Typography>;
  }

  if (error) {
    return <Typography sx={{ p: 3, color: "red" }}>{error}</Typography>;
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" sx={{ mb: 3 }}>
        Your Cart
      </Typography>

      {cartItems.length === 0 ? (
        <Typography>No items in cart</Typography>
      ) : (
        <>
          {cartItems.map((item) => (
            <Card
              key={item._id}
              sx={{
                display: "flex",
                mb: 2,
                p: 2,
                alignItems: "center",
                borderRadius: 2,
                boxShadow: 3
              }}
            >
              {/* IMAGE */}
              <img
                src={item.image}
                alt={item.productName}
                style={{
                  width: 120,
                  height: 120,
                  objectFit: "cover",
                  borderRadius: "8px"
                }}
              />

              {/* DETAILS */}
              <CardContent sx={{ flex: 1 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  {item.productName}
                </Typography>

                <Typography color="text.secondary">
                  ₹ {item.price}
                </Typography>

                <Typography>
                  Qty: {item.quantity}
                </Typography>
              </CardContent>

              {/* ACTION */}
              <Button
                variant="contained"
                color="error"
                onClick={() => handleRemove(item._id)}
              >
                Remove
              </Button>
            </Card>
          ))}

          {/* TOTAL */}
          <Typography variant="h5" sx={{ mt: 3 }}>
            Total: ₹ {totalPrice}
          </Typography>
        </>
      )}
    </Box>
  );
}

export default Cart;