import { useState } from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import CardActionArea from "@mui/material/CardActionArea";
import { Box, Button } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import menImg from "../assets/photos/men.png";
import womenImg from "../assets/photos/women.jpg";
import kidsImg from "../assets/photos/kids.jpg";
import appliancesImg from "../assets/photos/appliances.jpg";



function Home() {
  const navigate = useNavigate();
  return (
    <> 
       <Box sx={{display: "flex",gap: 3.5,flexWrap: "wrap",justifyContent: "center", mt:"15px"}} >
                                          
                                          {/* MEN */}
       <Card sx={{
               maxWidth: 330,
               cursor: "pointer",
               transition: "transform 0.3s ease, box-shadow 0.3s ease",
               "&:hover": {transform: "translateY(-6px)",boxShadow: 6,},}} onClick={() => navigate("/men")}>
       <CardActionArea>
       <CardMedia component="img" height="350" image={menImg} /><CardContent>
           
       <Typography 
       gutterBottom
              sx={{ fontFamily: "Montserrat, sans-serif",
              fontWeight: 700,letterSpacing: "1px",textTransform: "uppercase",fontSize: "1.4rem", }}>
              MEN</Typography>
       <Typography
                variant="body2" 
                sx={{fontFamily: "Montserrat, sans-serif",color: "text.secondary",}}>
                Discover the latest men’s fashion with premium styles designed for comfort,confidence, and everyday elegance.
       </Typography>
       </CardContent>
       </CardActionArea>
       </Card>
                                          {/* WOMEN */}

       <Card sx={{
              maxWidth: 330,
              cursor: "pointer",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              "&:hover": {transform: "translateY(-6px)",boxShadow: 6,},}} onClick={() => navigate("/women")}>
       <CardActionArea>
       <CardMedia component="img" height="350" image={womenImg} /><CardContent>

       <Typography 
        gutterBottom
               sx={{fontFamily: "Montserrat, sans-serif",
               fontWeight: 700,letterSpacing: "1px",textTransform: "uppercase",fontSize: "1.4rem",}}>
               WOMEN</Typography>
       <Typography
                 variant="body2"
                 sx={{fontFamily: "Montserrat, sans-serif",color: "text.secondary",}}>
                 Explore elegant women’s collections featuring modern designs,premium fabrics, and timeless fashion trends.
       </Typography>
       </CardContent>
       </CardActionArea>
       </Card>
                                             {/* KiDS */}

       <Card sx={{
               maxWidth: 330,
               cursor: "pointer",
               transition: "transform 0.3s ease, box-shadow 0.3s ease",
               "&:hover": {transform: "translateY(-6px)",boxShadow: 6,},}} onClick={() => navigate("/kids")}>
       <CardActionArea>
       <CardMedia component="img" height="350" image={kidsImg} /><CardContent>
        
       <Typography
                gutterBottom
                sx={{
                fontFamily: "Montserrat, sans-serif",
                fontWeight: 700,letterSpacing: "1px",textTransform: "uppercase",fontSize: "1.4rem", }}>
                KIDS</Typography>
       <Typography
                 variant="body2"
                 sx={{fontFamily: "Montserrat, sans-serif",color: "text.secondary",}}>
                 Fun, comfortable, and playful styles made for kids,perfect for everyday wear and special moments.
       </Typography>
       </CardContent>
       </CardActionArea>
       </Card>
                                          {/* //HOME APPLIANCES */}

       <Card sx={{
               maxWidth: 330,
               cursor: "pointer",
               transition: "transform 0.3s ease, box-shadow 0.3s ease",
               "&:hover": {transform: "translateY(-6px)",boxShadow: 6,},}} onClick={() => navigate("/appliances")}>
        <CardActionArea>
        <CardMedia component="img" height="350" image={appliancesImg} /><CardContent>

        <Typography
                gutterBottom
                sx={{
                fontFamily: "Montserrat, sans-serif",
                fontWeight: 700,letterSpacing: "1px",textTransform: "uppercase",fontSize: "1.4rem",}}> 
                HOME APPLIANCES</Typography>
       <Typography
                variant="body2"
                sx={{fontFamily: "Montserrat, sans-serif",color: "text.secondary",}}>
                Upgrade your home with reliable appliances designed for performance, efficiency, and modern living.
       </Typography>
       </CardContent>
       </CardActionArea>
       </Card>
      </Box>
    </>
  );
}
export default Home;



