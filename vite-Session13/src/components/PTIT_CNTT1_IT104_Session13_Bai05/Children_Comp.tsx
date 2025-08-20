type Product = {
  id: number;
  name: string;
  price: string;
  quantity: number;
};

type PropsType = {
  product: Product;
};

function Children_Comp({ product }: PropsType) {
  return (
    <div style={{ lineHeight: "1.8" }}>
      <h2>Dữ liệu trong component con</h2>
      <p>Id: {product.id}</p>
      <p>Product name: {product.name}</p>
      <p>Price: {product.price}</p>
      <p>Quantity: {product.quantity}</p>
    </div>
  );
}

export default Children_Comp;
