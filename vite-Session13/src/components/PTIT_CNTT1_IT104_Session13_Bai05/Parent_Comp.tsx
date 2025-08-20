import { Component } from "react";
import Children_Comp from "./Children_Comp";

type Product = {
  id: number;
  name: string;
  price: string;
  quantity: number;
};

type StateType = {
  product: Product;
};

class Parent_Comp extends Component<unknown, StateType> {
  constructor(props: unknown) {
    super(props);
    this.state = {
      product: {
        id: 1,
        name: "Bưởi ba roi",
        price: "12.000 đ",
        quantity: 6,
      },
    };
  }

  render() {
    return (
      <div>
        {/* Truyền product từ cha xuống con */}
        <Children_Comp product={this.state.product} />
      </div>
    );
  }
}

export default Parent_Comp;
