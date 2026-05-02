import React from "react";

function Account({ image, title, price }) {
  return (
    <>
      <div style={{ display: "flex", flexDirection: "row", gap: "20px" }}>
        <img
          style={{
            minWidth: "250px",maxWidth: "250px",height: "250px",objectFit: "contain",}}
          src={image}
          alt={title}
          onError={(e) => {e.target.src = `https://placehold.co/250x250?text=${title}`;}}/>
          
        <div>
          <h1>{title}</h1>
          <p>{price}</p>
          <button className="amazon">add to cart</button>
        </div>
      </div>
    </>
  );
}

export default Account;
