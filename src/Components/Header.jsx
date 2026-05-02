import { AppBar, Toolbar ,Button ,Typography, Box, Badge, Container } from "@mui/material";
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import SearchIcon from '@mui/icons-material/Search';
import { styled, alpha } from '@mui/material/styles';
import InputBase from '@mui/material/InputBase';
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import ContactMailIcon from "@mui/icons-material/ContactMail";
import CheckroomIcon from '@mui/icons-material/Checkroom';
import { DingtalkOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import { useContext } from 'react';
import { Context } from "./Context";
import LogoutIcon from '@mui/icons-material/Logout';
import { LoginContext } from "../Pages/LoginContext";




let Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  '&:hover': {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginLeft: 0,
  width: '100%',
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(1),
    width: 'auto',},
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}))

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  width: '100%',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    [theme.breakpoints.up('sm')]: {
      width: '12ch',
      '&:focus': {
        width: '20ch',
      },
    }
  },
}));


function Header (){

let {setLoggedIn}=useContext(LoginContext)

function logout (){

setLoggedIn(false)
}

const { count } = useContext(Context);

return(<> 



  <AppBar sx={{ backgroundColor: "#000" }}>
  <Toolbar
    sx={{
      display: "flex",
      justifyContent: "space-between",
      flexWrap: "wrap",gap: 2}}>

    {/* Logo */}
    <Link to="/home" style={{ textDecoration: "none", color: "white" }}>
      <Typography variant="h5" sx={{ fontWeight: 700 }}>
        <CheckroomIcon sx={{ verticalAlign: "middle", mr: 1 }} />
        Jungle Box <DingtalkOutlined />
      </Typography>
    </Link>

    {/* Search */}
    <Search sx={{ order: { xs: 3, sm: 2 } }}>
      <SearchIconWrapper>
      <SearchIcon />
      </SearchIconWrapper>
      <StyledInputBase placeholder="Search…" />
    </Search>

    {/* Right actions */}
  <Box
      sx={{
      display: "flex",
      gap: 1,
      alignItems: "center",
      order: { xs: 2, sm: 3 },
      flexWrap: "wrap" }}>
  <LogoutIcon onClick={logout} />
  <Button component={Link} to="/cart" style={{backgroundColor : "white" , color:"black"}} endIcon={<ShoppingCartIcon />}>Cart</Button>
  <Button component={Link} to="/account" style={{backgroundColor : "white" , color:"black"}} endIcon={<AccountCircleIcon />}>Account</Button>
  <Button component={Link} to="/contact" style={{backgroundColor : "white" , color:"black"}} endIcon={<ContactMailIcon />}><Badge badgeContent={count} color="primary" max={999}>Class Works</Badge></Button>
  </Box>

</Toolbar>
</AppBar>




</>)} 


export default Header


