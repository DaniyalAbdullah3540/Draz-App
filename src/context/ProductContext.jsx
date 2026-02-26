import { createContext } from "react";
export const ProductContext = createContext();
import { flashSaleProducts, newProducts, foryouProduct } from "../constant/constant";

export const ProductProvider = ({ children }) => {
  return (
    <ProductContext.Provider
      value={{
        flashSale: flashSaleProducts,
        newArrivals: newProducts,
        foryouProduct: foryouProduct,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};
