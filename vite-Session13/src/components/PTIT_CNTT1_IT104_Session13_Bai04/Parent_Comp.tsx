import { Component } from "react";
import Children_Comp from "./Children_Comp";

type StateType = {
  fullName: string;
};

class Parent_Comp extends Component<unknown, StateType> {
  constructor(props: unknown) {
    super(props);
    this.state = {
      fullName: "Bùi Minh Vũ",
    };
  }

  render() {
    return (
      <div style={{ lineHeight: "2" }}>
        <h3>Họ và tên bên component cha: {this.state.fullName}</h3>
        {/* Truyền dữ liệu xuống component con */}
        <Children_Comp fullName={this.state.fullName} />
      </div>
    );
  }
}

export default Parent_Comp;
