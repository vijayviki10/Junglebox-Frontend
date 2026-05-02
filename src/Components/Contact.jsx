import { useState } from "react";
import Account from "./Account";
import { Box, Button, TextField, Typography } from "@mui/material";
import Counter from "./Counter";

function Contact() {

   let [result, setResult] = useState(0);

   async function submit() {
   let url = `http://localhost:3000/sum?a=${values.firstValue}&b=${values.secondValue}`;

   const response = await fetch(url);

   const resultFromBackend = await response.text();

   setResult(resultFromBackend);}

   let [values, setValues] = useState({ firstValue: 0, secondValue: 0 });

    function handleChange(e) {
    if (e.target.id == "first") {
    values.firstValue = e.target.value;
    setValues({ ...values });
    }else {
    values.secondValue = e.target.value;
    setValues({ ...values });
    }
  } 

  let product1 = {
    image: "https://m.media-amazon.com/images/I/510WkOj8FLL._AC_SL1000_.jpg",
    title: "Iphone 17 Pro",
    price: "₹1,50,000",
  };
  let product2 = {
    image: "https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/products/pictures/item/free/original/samsung/494743148/0/JZjoG_VfDL-vwV_3vchAU-SamsungS26Ultra-494743148-i-1.jpg",
    title: "Samsung 26 Ultra",
    price: "₹1,29,999",
  };
  let product3 = {
    image: "https://rukminim2.flixcart.com/image/1536/1536/xif0q/mobile/t/g/f/-original-imahfjsgjygxkmez.jpeg?q=90",
    title: "Google Pixel 10 Pro",
    price: "₹1,06,990",
  };

  let proproduct = [product1, product2, product3];

  let [newproduct, setNewproduct] = useState({image: "",title: "",price: "", });
  let [products, setProduct] = useState(proproduct);


  function handleClick() {
    setProduct([...products, newproduct]);
    setNewproduct({ image: "", title: "", price: "" });
  }

  return (

    <div
      style={{
        display: "flex",flexWrap: "wrap",justifyContent: "center",alignItems: "center",gap: "20px",marginTop: "20px",}}>
                 

      {products.map((item, index) => (
      <Account
          key={index}
          image={item.image}
          title={item.title}
          price={item.price}/>))}

      <div >
        <TextField
          label="Image URL"
          value={newproduct.image}
          onChange={(e) =>
          setNewproduct({ ...newproduct, image: e.target.value })}/>

        <TextField
          label="Title"
          value={newproduct.title}
          onChange={(e) =>
          setNewproduct({ ...newproduct, title: e.target.value })}/>

        <TextField
          label="Price"
          value={newproduct.price}
          onChange={(e) =>
          setNewproduct({ ...newproduct, price: e.target.value })}/>
            
        <Button variant="contained" onClick={handleClick}>
          Add
        </Button>
        </div>
        

      <div 
        style={{
          display: "flex",flexDirection: "column",alignItems: "center",gap: "20px",marginTop: "20px",}}>
          <Counter/></div>
        
      
      <div
       style={{
        display: "flex",justifyContent: "center",alignItems: "center",gap: "20px",marginTop: "20px",}}>
      
       <TextField id="first" value={values.firstValue} onChange={handleChange} />
       <TextField value={values.secondValue} onChange={handleChange} />
       <Button onClick={submit} variant="contained">CLICK</Button>
       <Typography>Add{result}</Typography>
    </div>
    </div>
  );
}

export default Contact;
