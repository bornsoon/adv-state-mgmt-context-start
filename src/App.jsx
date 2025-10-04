// import { useState } from "react";

import Header from "./components/Header.jsx";
import Shop from "./components/Shop.jsx";
import Product from "./components/Product.jsx";
import { DUMMY_PRODUCTS } from "./dummy-products.jsx";
// import { CartContext } from "./store/shopping-cart-context.jsx";
import CartContextProvider from "./store/shopping-cart-context.jsx";

function App() {
  // ./store/shopping-cart-context.jsx 로 코드 옮김
  return (
    // <CartContext> 이 notation은 React 19부터 가능
    // <CartContext.Provider value={ctxValue /*{ items: []} 기본값 */}>
    // The default value set when creating the context is only used if a component
    // that was not wrapped by the Prvoider component tries to access the context value.
    <CartContextProvider>
      <Header
      // cart={shoppingCart}
      // onUpdateCartItemQuantity={handleUpdateCartItemQuantity}
      />
      <Shop
      //  onAddItemToCart={handleAddItemToCart}
      >
        {DUMMY_PRODUCTS.map((product) => (
          <li key={product.id}>
            <Product
              {...product}
              //  onAddToCart={handleAddItemToCart}
            />
          </li>
        ))}
      </Shop>
    </CartContextProvider>
  );
}

export default App;
