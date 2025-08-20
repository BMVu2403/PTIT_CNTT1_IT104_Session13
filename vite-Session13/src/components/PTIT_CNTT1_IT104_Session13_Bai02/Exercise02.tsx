import { Component } from "react";

type StateType = {
  id: number;
  fullName: string;
  dob: string;
  address: string;
};

class Exercise02 extends Component<unknown, StateType> {
  constructor(props: unknown) {
    super(props);
    this.state = {
      id: 1,
      fullName: "Bùi Minh Vũ",
      dob: "24/03/2006",
      address: "Hà Đông, Hà Nội",
    };
  }

  render() {
    return (
      <div style={{ lineHeight: "2" }}>
        <h2>Thông tin cá nhân</h2>
        <p>id: {this.state.id}</p>
        <p>Tên: {this.state.fullName}</p>
        <p>Ngày sinh: {this.state.dob}</p>
        <p>Địa chỉ: {this.state.address}</p>
      </div>
    );
  }
}

export default Exercise02;
