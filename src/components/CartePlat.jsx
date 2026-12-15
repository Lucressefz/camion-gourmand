import { useState } from "react";
import { formaterPrix } from "../utils/menu.js";

function CartePlat({ plat }) {
  const { nom, description, prix, vegetarien, epuise } = plat;
  const [quantity , setQuantity] = useState(0);

  return (
    <article className={epuise ? "carte epuise" : "carte"}>
      <div>
        {vegetarien && <span className="badge badge-vege">Végétarien</span>}
        {epuise && <span className="badge badge-epuise">Épuisé</span>}
      </div>
      <h3>{nom}</h3>
      <p className="description">{description}</p>
      <p className="prix">{formaterPrix(prix)}</p>
      <div className="quantite">
        <button className="quantite button" onClick = {() => setQuantity(quantity - 1)} disabled={quantity <= 0 || epuise}>-</button>
        <strong className="quantite nombre">{quantity}</strong>
        <button className="quantite button" onClick = {() => setQuantity(quantity + 1)} disabled={epuise}>+</button>
      </div>
    </article>
  );
}

export default CartePlat;
