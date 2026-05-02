import { Box } from "@mui/material";
import Account from "./Account";
import Cart from "./Cart";
import Contact from "./Contact";
import { Route, Routes, Navigate } from "react-router-dom";
import Home from "./Home";
import Men from "../Collection/Men";
import Women from "../Collection/Women";


function Content() {
  return (
    <Box>
      <Routes>

                {/* ✅ Default redirect page*/}
        <Route path="/" element={<Navigate to="/home" replace />} />

        <Route path="/home" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/account" element={<Account />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/men" element={<Men/>} />
        <Route path="/women" element={<Women/>} />
        
      </Routes>
    </Box>
  );
}

export default Content;
