import { useState } from "react";

export default function App() {
  const [cart, setCart] = useState([]);

  const items = [
    "Pollo",
    "Carne",
    "Jamón y queso",
    "Pollo a la mostaza",
    "Cheeseburger",
    "Verdura",
  ];

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const message = encodeURIComponent(
    "Hola! Quiero pedir: " + cart.join(", ")
  );

  return (
    <div style={{fontFamily:"Arial", padding:20}}>
      <h1>Empanadas al Punto</h1>
      <p>Vos las terminás, nosotros las perfeccionamos</p>

      <img src="https://images.unsplash.com/photo-1604908176997-4318f8cddc2b"
        style={{width:"100%", maxHeight:250, objectFit:"cover"}} />

      <h2>Sabores</h2>
      {items.map((item) => (
        <div key={item} style={{marginBottom:10}}>
          {item}
          <button onClick={() => addToCart(item)} style={{marginLeft:10}}>
            Agregar
          </button>
        </div>
      ))}

      <h2>Tu pedido</h2>
      {cart.length === 0 ? <p>Vacío</p> : cart.map((c,i)=><div key={i}>• {c}</div>)}

      <a href={`https://wa.me/5492324522693?text=${message}`} target="_blank">
      <a href={`https://wa.me/5492324593184?text=${message}`} target="_blank">
        <button style={{marginTop:20}}>Pedir por WhatsApp</button>
      </a>
    </div>
  );
}
