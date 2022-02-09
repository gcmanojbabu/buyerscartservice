import React from "react";
import ReactDOM from "react-dom";
import App from "./App";
import BannerComponent from "./components/BannerComponent/BannerComponent";
import FooterLayout from "./layouts/FooterLayout/FooterLayout";
import HeaderLayout from "./layouts/HeaderLayout/HeaderLayout";
import HomeScreen from "./screens/LoginScreen/HomeScreen/HomeScreen";
import LoginScreen from "./screens/LoginScreen/LoginScreen";

ReactDOM.render(
  <React.StrictMode>
    {/* <HeaderLayout></HeaderLayout> */}
    {/* <BannerComponent></BannerComponent> */}
    <HomeScreen></HomeScreen>
    {/* <LoginScreen></LoginScreen> */}
    {/* <FooterLayout></FooterLayout> */}
  </React.StrictMode>,
  document.getElementById("root")
);
