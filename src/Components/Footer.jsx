import { Box, Grid, Typography, TextField, Button, IconButton, Divider } from "@mui/material";
import { Facebook, Twitter, Instagram, GitHub } from "@mui/icons-material";
import CheckroomIcon from '@mui/icons-material/Checkroom';

export default function Footers() {
  return (
    <Box sx={{ backgroundColor: "#f9fafb", padding: "60px 40px" }}>
      
      {/* Main Footer Section */}
      <Grid container spacing={6} maxWidth="lg" sx={{ margin: "auto" }}>
        
        {/* Brand Section */}
        <Grid item xs={12} md={4}>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            <CheckroomIcon sx={{color:"black"}}>Jungle Box</CheckroomIcon> 
          </Typography>
          <Typography sx={{ marginTop: 2, color: "#555", lineHeight: 1.6 }}>
            Quality products, secure checkout, and reliable delivery designed. 
            to make your online shopping experience enjoyable.
          </Typography>

          {/* Social Icons */}
          <Box sx={{ display: "flex", gap: 2, marginTop: 3 }}>
          <IconButton
          onClick={() => window.open("https://x.com/JVIJAYVIKEY", "_blank")}
          sx={{ backgroundColor: "#222",color: "white","&:hover": { backgroundColor: "#2962ff" }}}>
          <Twitter />
          </IconButton>
          <IconButton sx={{ backgroundColor: "#222", color: "white", "&:hover": { backgroundColor: "#2962ff" } }}>
          <Facebook />
          </IconButton>
          <IconButton
          onClick={() => window.open("https://www.instagram.com/vijayvikii?igsh=MW41dG5oMzU3eTExcQ==", "_blank")}
          sx={{ backgroundColor: "#222",color: "white","&:hover": { backgroundColor: "#2962ff" }}}>
          <Instagram />
          </IconButton>
           <IconButton
          onClick={() => window.open("https://github.com/", "_blank")}
          sx={{ backgroundColor: "#222",color: "white","&:hover": { backgroundColor: "#2962ff" }}}>
          <GitHub />
          </IconButton>
          </Box>
        </Grid>

        {/* Company Links */}
        <Grid item xs={6} md={2}>
          <Typography sx={{ fontWeight: 700, fontSize: 14, color: "#777", letterSpacing: 1 }}>
            COMPANY
          </Typography>
          <Box sx={{ marginTop: 2, display: "flex", flexDirection: "column", gap: 1.5 }}>
            <Typography className="hover">About</Typography>
            <Typography className="hover">Features</Typography>
            <Typography className="hover">Works</Typography>
            <Typography className="hover">Career</Typography>
          </Box>
        </Grid>

        {/* Help Links */}
        <Grid item xs={6} md={2}>
          <Typography sx={{ fontWeight: 700, fontSize: 14, color: "#777", letterSpacing: 1 }}>
            HELP
          </Typography>
          <Box sx={{ marginTop: 2, display: "flex", flexDirection: "column", gap: 1.5 }}>
            <Typography>Customer Support</Typography>
            <Typography>Delivery Details</Typography>
            <Typography>Terms & Conditions</Typography>
            <Typography>Privacy Policy</Typography>
          </Box>
        </Grid>

        {/* Newsletter */}
        <Grid item xs={12} md={4}>
          <Typography sx={{ fontWeight: 700, fontSize: 14, color: "#777", letterSpacing: 1 }}>
            SUBSCRIBE TO NEWSLETTER
          </Typography>

          <Box sx={{ marginTop: 2 }}>
            <TextField variant="outlined" placeholder="Enter your email" fullWidth />
            <Button
              variant="contained"
              sx={{ marginTop: 2, padding: "10px 20px", fontWeight: 600 }}
              fullWidth
            >
              Subscribe
            </Button>
          </Box>
        </Grid>
      </Grid>

      {/* Divider */}
      <Divider sx={{ marginY: 5 }} />

      {/* Copyright */}
      <Typography align="center" sx={{ fontSize: 14, color: "#777" }}>
        © Copyright 2025, All Rights Reserved by Jungle Box
      </Typography>
    </Box>
  );
}
