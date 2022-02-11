import React from "react";
import ReactDOM from "react-dom";
import Test from "Test";
import App from "./App";
import BannerComponent from "./components/BannerComponent/BannerComponent";
import FooterLayout from "./layouts/FooterLayout/FooterLayout";
import HeaderLayout from "./layouts/HeaderLayout/HeaderLayout";
import HomeScreen from "./screens/HomeScreen/HomeScreen";
import LoginScreen from "./screens/LoginScreen/LoginScreen";
import { BrowserRouter, Router, Routes, Route, Link } from "react-router-dom";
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
  <BrowserRouter>
    {/* <Router>
      <div>
        <nav>
          <ul>
            <li>
              <Link to="/home">Home</Link>
            </li>
            <li>
              <Link to="/login">Login</Link>
            </li>
          </ul>
        </nav>

        <Routes>
          <Route path="/login" element={<LoginScreen />}></Route>
          <Route path="/home" element={<HomeScreen />}></Route>
        </Routes>
      </div>
    </Router> */}

    {/* <Test></Test> */}
    {/* <HeaderLayout></HeaderLayout> */}
    {/* <BannerComponent></BannerComponent> */}
    <HomeScreen></HomeScreen>
    {/* <LoginScreen></LoginScreen> */}
    {/* <FooterLayout></FooterLayout> */}
  </BrowserRouter>,
  document.getElementById("root")
);
