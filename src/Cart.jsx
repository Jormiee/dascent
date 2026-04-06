import React from "react";

export default function Cart({ cart, setOpenCart }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="cart-content">

      {/* HEADER */}
      <div className="cart-header">
        <button className="back-btn" onClick={() => setOpenCart(false)}>
          ← BACK
        </button>
        <span className="bag-title">BAG ({cart.length})</span>
      </div>

      {/* ITEMS */}
      {cart.length === 0 ? (
        <div className="cart-center">
          <h2>STILL SHOPPING?</h2>
          <p>Your cart is currently empty.</p>
          <button onClick={() => setOpenCart(false)} className="shop-btn">
            SHOP ALL
          </button>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cart.map(item => (
              <div key={item.id} className="cart-row">

                {/* IMAGE */}
                <img src={item.image} alt={item.name} />

                {/* INFO */}
                <div className="cart-info">
                  <div className="cart-top-row">
                    <h4>{item.name}</h4>
                    <button className="remove-btn">✕</button>
                  </div>

                  <p>Size: {item.size}</p>
                  <p>Color: {item.color}</p>

                  <div className="cart-bottom-row">
                    <div className="qty">
                      QTY:
                      <input
                        type="number"
                        value={item.qty}
                        min="1"
                        readOnly
                      />
                    </div>

                    <span className="price">
                      ${item.price.toFixed(2)} USD
                    </span>
                  </div>
                </div>

              </div>
            ))}
          </div>

          {/* FOOTER */}
          <div className="cart-footer">
            <div className="total-row">
              <span>Estimated total</span>
              <span>${total.toFixed(2)} USD</span>
            </div>

            <button className="checkout-btn">
              CONTINUE TO CHECKOUT
            </button>
          </div>
        </>
      )}
    </div>
  );
}