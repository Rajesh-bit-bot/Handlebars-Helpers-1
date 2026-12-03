import productTemplate from "../handlebars/productTemplate";

function ProductCard({ product }) {
  const html = productTemplate(product);

  return (
    <div
      className="product-container"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export default ProductCard;