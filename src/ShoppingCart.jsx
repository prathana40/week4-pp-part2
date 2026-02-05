import { useState } from "react";

function ShoppingCart() {
  const [cartItems, setCartItems] = useState([]);
  const [itemName, setItemName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");

  const addToCart = () => {
    const newItem = {
      itemName,
      quantity: Number(quantity),
      price: Number(price),
    };

    setCartItems([...cartItems, newItem]);

    setItemName("");
    setQuantity("");
    setPrice("");
  };

  return (
    <div>
      <h2>Shopping Cart</h2>

      <input
        type="text"
        placeholder="Item name"
        value={itemName}
        onChange={(e) => setItemName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Quantity"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
      />

      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <button onClick={addToCart}>Add to Cart</button>

      <ul>
        {cartItems.map((item, index) => (
          <li key={index}>
            {item.itemName} – {item.quantity} × ${item.price}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ShoppingCart;
