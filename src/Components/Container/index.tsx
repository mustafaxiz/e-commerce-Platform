import Header from "../Header";
import ProductCard from "../ProductCard";
import { products } from "./Constants";

export default function Container() {

  return (
    <>
    <div className="flex flex-wrap">
      {products.map((product) => (
        <ProductCard
          id = {product.id}
          title = {product.title}
          description = {product.description}
          image = {product.image}
          fullDescription = {product.fullDescription}
          features = {product.features}
          specifications = {product.specifications}
          usage = {product.usage}
        />
      ))}
    </div>
    </>

  );
}
