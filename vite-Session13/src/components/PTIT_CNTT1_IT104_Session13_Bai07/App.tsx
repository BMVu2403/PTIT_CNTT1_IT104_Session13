import { Component } from "react";

type StateType = {
  theme: "light" | "dark";
  language: "english" | "vietnamese";
};

class App extends Component<unknown, StateType> {
  constructor(props: unknown) {
    super(props);
    this.state = {
      theme: "light",
      language: "english",
    };
  }

  toggleTheme = () => {
    this.setState((prev) => ({
      theme: prev.theme === "light" ? "dark" : "light",
    }));
  };

  toggleLanguage = () => {
    this.setState((prev) => ({
      language: prev.language === "english" ? "vietnamese" : "english",
    }));
  };

  render() {
    const { theme, language } = this.state;

    const appStyle = {
      backgroundColor: theme === "light" ? "white" : "black",
      color: theme === "light" ? "black" : "white",
      width: "400px", // chiều rộng cố định
      height: "250px", // chiều cao cố định
      margin: "50px auto", // căn giữa ngang + cách trên
      border: "1px solid gray",
      borderRadius: "8px",
      display: "flex",
      flexDirection: "column" as const,
      justifyContent: "center",
      alignItems: "center",
      fontSize: "18px",
      fontWeight: "bold",
      gap: "10px",
    };

    const themeText = theme === "light" ? "Sáng" : "Tối";
    const languageText = language === "english" ? "English" : "Tiếng Việt";

    return (
      <div style={appStyle}>
        <div>
          <p>Nền: {themeText}</p>
          <p>Ngôn ngữ: {languageText}</p>
        </div>

        <div style={{ display: "flex", gap: "10px" }}>
          <button onClick={this.toggleTheme}>Đổi Theme</button>
          <button onClick={this.toggleLanguage}>Đổi Ngôn ngữ</button>
        </div>
      </div>
    );
  }
}

export default App;
