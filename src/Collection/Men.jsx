import {Card,CardContent,CardMedia,Typography,CardActionArea,Box,Button} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Men() {
const navigate = useNavigate();

  const parsePrice = (price) =>
    Number(price.replace(/[^\d]/g, ""));

  // 🔹 Add to cart
  const handleAddToCart = async (item) => {
    try {
      const res = await fetch("http://localhost:5000/api/cart/add", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
        userId: "user123",
        productName: item.title,
        price: parsePrice(item.price),
        image: item.image
        })
      });

      if (!res.ok) throw new Error("Failed to add");

      await res.json();

    
      alert("Added to cart ✅");
      navigate("/cart");

    } catch (err) {
      console.error(err);
      alert("Something went wrong ❌");
    }
  };

  const categories = [
    {
      title: "T-SHIRT",
      image: "https://m.media-amazon.com/images/I/710o0VupScL._AC_SX679_.jpg",
      price: "₹ 500",
    },
    {
      title: "SHIRT",
      image: "https://m.media-amazon.com/images/I/61yaaSFpaBL._SX569_.jpg",
      price: "₹ 1000",
    },
    {
      title: "JEANS",
      image: "https://m.media-amazon.com/images/I/616xchp1ECL._SY741_.jpg",
      price: "₹ 1500",
    },
    {
      title: "SHOES",
      image: "https://www.campusshoes.com/cdn/shop/products/CAMPPADELJR_22C-313_CRM-BLK_2.jpg?v=1756267801",
      price: "₹ 2000",
    },
  ];

  return (
    <Box
      sx={{
        display: "flex",
        gap: 3,
        flexWrap: "wrap",
        justifyContent: "center",mt: 2,px: 2}}>

    {categories.map((item, index) => (
    <Card
        key={index}
        sx={{
         maxWidth: 300,
         width: "100%",
         transition: "0.3s",
         "&:hover": {transform: "translateY(-6px)", boxShadow: 6
         }}}>


        <CardActionArea>
            
          <CardMedia
             component="img"
             height="320"
             image={item.image}
             alt={item.title}/>

          <CardContent>
            <Typography
              sx={{
                fontWeight: 700,
                textTransform: "uppercase",
                fontSize: "1.2rem"}}>
                {item.title}
            </Typography>

            <Typography color="text.secondary" sx={{ mb: 1 }}>
                {item.price}
            </Typography>

            <Button
             fullWidth
             variant="contained"
             color="error"
             onClick={() => handleAddToCart(item)}>Add To Cart</Button>

            </CardContent>
          </CardActionArea>
        </Card>

      ))}
    </Box>
  );
}