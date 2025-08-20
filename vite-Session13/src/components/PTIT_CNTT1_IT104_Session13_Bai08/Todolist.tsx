import { Component } from "react";

type Task = {
  id: number;
  name: string; // tên công việc
  assign: string; // người thực hiện
  status: boolean; // true = hoàn thành, false = chưa hoàn thành
  created_at: Date; // thời gian tạo
};

type StateType = {
  tasks: Task[];
};

class Todolist extends Component<unknown, StateType> {
  constructor(props: unknown) {
    super(props);
    this.state = {
      tasks: [
        {
          id: 1,
          name: "Thiết kế giao diện Header",
          assign: "Nguyễn Văn A",
          status: false,
          created_at: new Date("2024-03-21T13:12:12"),
        },
        {
          id: 2,
          name: "Thiết kế giao diện Footer",
          assign: "Nguyễn Văn B",
          status: true,
          created_at: new Date("2024-03-21T15:10:50"),
        },
      ],
    };
  }

  // Hàm format ngày giờ về dd/mm/yyyy hh:mm:ss
  formatDate(date: Date) {
    const d = date.getDate().toString().padStart(2, "0");
    const m = (date.getMonth() + 1).toString().padStart(2, "0");
    const y = date.getFullYear();
    const hh = date.getHours().toString().padStart(2, "0");
    const mm = date.getMinutes().toString().padStart(2, "0");
    const ss = date.getSeconds().toString().padStart(2, "0");
    return `${d}/${m}/${y} ${hh}:${mm}:${ss}`;
  }

  render() {
    return (
      <div style={{ padding: "20px" }}>
        <h2>Danh sách công việc</h2>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            textAlign: "center", // căn giữa nội dung ô
          }}
          border={1}
        >
          <thead style={{ backgroundColor: "#f4f4f4" }}>
            <tr>
              <th style={{ padding: "10px" }}>STT</th>
              <th style={{ padding: "10px" }}>Tên công việc</th>
              <th style={{ padding: "10px" }}>Người thực hiện</th>
              <th style={{ padding: "10px" }}>Trạng thái</th>
              <th style={{ padding: "10px" }}>Thời gian tạo</th>
              <th style={{ padding: "10px" }}>Chức năng</th>
            </tr>
          </thead>
          <tbody>
            {this.state.tasks.map((task, index) => (
              <tr key={task.id}>
                <td style={{ padding: "10px" }}>{index + 1}</td>
                <td style={{ padding: "10px" }}>{task.name}</td>
                <td style={{ padding: "10px" }}>{task.assign}</td>
                <td style={{ padding: "10px" }}>
                  {task.status ? (
                    <span style={{ color: "green", fontWeight: "bold" }}>
                      Hoàn thành
                    </span>
                  ) : (
                    <span style={{ color: "red", fontWeight: "bold" }}>
                      Chưa hoàn thành
                    </span>
                  )}
                </td>
                <td style={{ padding: "10px" }}>
                  {this.formatDate(task.created_at)}
                </td>
                <td style={{ padding: "10px" }}>
                  <button
                    style={{
                      marginRight: "10px",
                      backgroundColor: "orange",
                      border: "none",
                      padding: "5px 15px",
                      cursor: "pointer",
                      color: "#fff",
                      borderRadius: "5px",
                    }}
                  >
                    Sửa
                  </button>
                  <button
                    style={{
                      backgroundColor: "red",
                      border: "none",
                      padding: "5px 15px",
                      cursor: "pointer",
                      color: "#fff",
                      borderRadius: "5px",
                    }}
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
}

export default Todolist;
