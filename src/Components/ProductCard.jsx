const ProductCard = ({ product }) => {
  const discount = Math.round(
    ((product.oldPrice - product.price) / product.oldPrice) * 100,
  );

  return (
    <div className="bg-white p-4 rounded-lg shadow hover:shadow-xl transition duration-300 border border-transparent hover:border-gray-500">
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-40 object-contain"
      />
      <h3 className="mt-3 text-sm font-medium line-clamp-2">{product.title}</h3>
      <div className="mt-2">
        <span className="text-orange-600 font-bold text-lg">
          Rs.{product.price.toLocaleString()}
        </span>
      </div>
      <div className="text-gray-500 text-sm">
        <span className="line-through">
          Rs.{product.oldPrice.toLocaleString()}
        </span>
        <span className="ml-2 text-green-600">-{discount}%</span>
      </div>
    </div>
  );
};

export default ProductCard;
