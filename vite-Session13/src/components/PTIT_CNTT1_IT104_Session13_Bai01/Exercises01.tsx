import { Component } from "react";

type StateType = {
  fullName: string;
};

class Exercise01 extends Component<unknown, StateType> {
  constructor(props: unknown) {
    super(props);
    this.state = {
      fullName: "Bùi Minh Vũ",
    };
  }

  render() {
    return (
      <div style={{ lineHeight: "2" }}>
        <h2>Thông tin cá nhân</h2>
        <p>Họ và tên: {this.state.fullName}</p>
      </div>
    );
  }
}

export default Exercise01;
