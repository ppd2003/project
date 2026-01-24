import { useParams, Link } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { useEffect, useState } from "react";
import { assets } from "../assets/assets";
import ProductCard from "../component/ProductCard";

const ProductDetails = () => {
  const { products, navigate, currency, addToCart } = useAppContext();
  const { id } = useParams();
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [thumbnail, setThumbnail] = useState(null);

  const product = products.find((item) => item._id === id);

  useEffect(() => {
    if (products.length > 0 && product) {
      let productCopy = products.filter(
        (item) =>
          product.category === item.category &&
          item._id !== product._id
      );
      setRelatedProducts(productCopy.slice(0, 5));
    }
  }, [products, product]);

  useEffect(() => {
    if (product) {
      setThumbnail(product.image[0]);
    }
  }, [product]);

  return product && (
    <div className="mt-12">
      <p>
        <Link to={'/'}>Home</Link> /
        <Link to={'/products'}> Products</Link> /
        <Link to={`/products/${product.category.toLowerCase()}`}>
          {product.category}
        </Link> /
        <span className="text-primary"> {product.name}</span>
      </p>

      {/* rest stays same */}
      
      <div className="flex flex-col items-center mt-20">
        <div className="flex flex-col items-center w-max">
          <p className="text-3xl font-medium">Related Products</p>
          <div className="w-20 h-0.5 bg-primary rounded-full mt-2"></div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 mt-6 w-full">
          {relatedProducts
            .filter((p) => p.inStock)
            .map((p, index) => (
              <ProductCard key={index} product={p} />
            ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
