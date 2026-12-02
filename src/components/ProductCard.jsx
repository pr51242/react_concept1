
const ProductCard = ({ image, productName, price, available }) => {
  return (
    <>
      <img src={image} alt={productName} width="300"  height="220" mb-2  />
      <h2>{productName}</h2>
      <h4>Price: ₹{price}</h4>
      <p>Available: {available}</p>
    </>
  );
};

export default ProductCard;