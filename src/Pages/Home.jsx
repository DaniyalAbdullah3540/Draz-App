import React, { useState, useContext, useRef, useEffect } from "react";
import { ProductContext } from "../context/ProductContext";
import ProductCard from "../Components/ProductCard";
import banner1 from "../assets/images/banner1.png";
import banner2 from "../assets/images/banner2.png";
import banner3 from "../assets/images/banner3.png";
import banner4 from "../assets/images/banner4.png";
import banner5 from "../assets/images/banner5.png";
import { NEXT, PREVIOUS, TITLE_CLASSES, ZERO, PRODUCT_DIV_CLASSES } from "../constant/constant";

const Home = ({ searchTerm, scrollToProducts, setScrollToProducts }) => {
  const [current, setCurrent] = useState(0);

  const { flashSale, newArrivals, foryouProduct } = useContext(ProductContext);

  const productSectionRef = useRef(null);
  const images = [banner1, banner2, banner3, banner4];

  const changeSlide = (direction) => {
    setCurrent((prev) => (prev + direction + images.length) % images.length);
  };

  const filterProducts = (products) => {
    if (!searchTerm) return products;
    return products?.filter((product) =>
      product.title?.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  };

  const filteredFlashSale = filterProducts(flashSale);
  const filteredNewArrivals = filterProducts(newArrivals);
  const filteredForYou = filterProducts(foryouProduct);
    const noProducts =
    filteredFlashSale.length === ZERO &&
    filteredNewArrivals.length === ZERO &&
    filteredForYou.length === ZERO;


  useEffect(() => {
    if (scrollToProducts && productSectionRef.current) {
      productSectionRef.current.scrollIntoView({
        behavior: "smooth",
      });
      setScrollToProducts(false);
    }
  }, [scrollToProducts]);

  return (
    <div className="bg-gray-300 pb-3">
      {/* Banner Slider */}
      <div className="relative mx-6 h-[300px] md:h-[400px] overflow-hidden rounded">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`banner-${index}`}
            className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-500 ${
              index === current ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <button
          onClick={() => changeSlide(PREVIOUS)}
          className="absolute top-1/2 left-1 -translate-y-1/2 bg-white bg-opacity-50 px-2 rounded-full cursor-pointer"
        >
          ❮
        </button>
        <button
          onClick={() => changeSlide(NEXT)}
          className="absolute top-1/2 right-1 -translate-y-1/2 bg-white bg-opacity-50 px-2 rounded-full cursor-pointer"
        >
          ❯
        </button>
      </div>
      {/* Banner 5 */}
      <div className="w-full my-6 overflow-hidden">
        <img src={banner5} alt="banner5" className="w-full object-cover" />
      </div>
      {/* Products Section */}
      <div ref={productSectionRef}>
        {/* No products message */}
        {noProducts && (
          <div className="text-center text-[50px] ml-6 text-[#424242] h-[50vh] flex items-center justify-center ">
            No products found 😓.
          </div>
        )}
        {/* Flash Sale */}
        {filteredFlashSale.length > ZERO && (
          <>
            <p className={TITLE_CLASSES}>Flash Sale</p>
            <div className={PRODUCT_DIV_CLASSES}>
              {filteredFlashSale.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
        {/* New Arrivals */}
        {filteredNewArrivals.length > ZERO && (
          <>
            <p className={TITLE_CLASSES}>New Arrivals</p>
            <div className={PRODUCT_DIV_CLASSES}>
              {filteredNewArrivals.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
        {/* For You Products */}
        {filteredForYou.length > ZERO && (
          <>
            <p className={TITLE_CLASSES}>
              For You Products
            </p>
            <div className={PRODUCT_DIV_CLASSES}>
              {filteredForYou.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Home;
