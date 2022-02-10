import React from "react";
import ReactDOM from "react-dom";
import Test from "Test";
import App from "./App";
import BannerComponent from "./components/BannerComponent/BannerComponent";
import FooterLayout from "./layouts/FooterLayout/FooterLayout";
import HeaderLayout from "./layouts/HeaderLayout/HeaderLayout";
import HomeScreen from "./screens/HomeScreen/HomeScreen";
import LoginScreen from "./screens/LoginScreen/LoginScreen";

// import "assets/vendor/bootstrap/dist/js/bootstrap.bundle.min.js";
// import "assets/vendor/tiny-slider/dist/min/tiny-slider.js";
// import "assets/vendor/simplebar/dist/simplebar.min.js";
// import "assets/vendor/smooth-scroll/dist/smooth-scroll.polyfills.min.js";
// import "assets/js/theme.min.js";

//  <script src="vendor/bootstrap/dist/js/bootstrap.bundle.min.js"></script>
//   <script src="vendor/simplebar/dist/simplebar.min.js"></script>
//   <script src="vendor/tiny-slider/dist/min/tiny-slider.js"></script>
//   <script src="vendor/smooth-scroll/dist/smooth-scroll.polyfills.min.js"></script>

ReactDOM.render(
  <React.StrictMode>
    <Test></Test>
    {/* <HeaderLayout></HeaderLayout> */}
    {/* <BannerComponent></BannerComponent> */}
    {/* <HomeScreen></HomeScreen> */}
    {/* <LoginScreen></LoginScreen> */}
    {/* <FooterLayout></FooterLayout> */}
  </React.StrictMode>,
  document.getElementById("root")
);
