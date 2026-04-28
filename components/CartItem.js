import React from "react";

export default function CartItem({ item, onUpdate, onRemove, finalPrice }) {
  console.log("final price=>", finalPrice);
  return (
    <>
      <div className="cart-item">
        <img src={item.thumbnail} alt={item.title} />

        <div className="details">
          <h3>{item.title}</h3>
          <p>
            {item.discountPercentage > 0 && (
              <span className="offer-percentage">
                {item.discountPercentage}% OFF
              </span>
            )}{" "}
            <span
              className={
                item.discountPercentage > 0 ? "offer-price" : "real-price"
              }
            >
              ${item.price}
            </span>{" "}
            {item.discountPercentage > 0 && (
              <span className="final-price">${finalPrice}</span>
            )}
          </p>

          <div className="actions">
            <button onClick={() => onUpdate(item.id, -1)}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => onUpdate(item.id, 1)}>+</button>
          </div>
        </div>

        <div className="right">
          <p>${(finalPrice * item.quantity).toFixed(2)}</p>
          <button onClick={() => onRemove(item.id)} className="remove">
            Remove
          </button>
        </div>
      </div>
    </>
  );
}
