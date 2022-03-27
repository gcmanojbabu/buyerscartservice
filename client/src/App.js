import React from 'react';
import ReactDOM from 'react-dom';
import Test from 'Test';
import BannerComponent from './components/BannerComponent/BannerComponent';
import FooterLayout from './layouts/FooterLayout/FooterLayout';
import HeaderLayout from './layouts/HeaderLayout/HeaderLayout';
import HomeScreen from './screens/HomeScreen/HomeScreen';
import LoginScreen from './screens/LoginScreen/LoginScreen';
import ProductsListScreen from './screens/ProductsListScreen/ProductsListScreen';
import { BrowserRouter, Router, Routes, Route, Link } from 'react-router-dom';
import ProductScreen from 'screens/ProductScreen/ProductScreen';
import CartScreen from 'screens/CartScreen/CartScreen';
import CheckoutScreen from 'screens/CheckoutScreen/CheckoutScreen';
import OrdersScreen from 'screens/OrdersScreen/OrdersScreen';
import ProductScreenTest from 'screens/ProductScreen/ProductScreenTest';

export default function App() {
  return (
    <>
      <BrowserRouter>
        <HeaderLayout />
        <Routes>
          <Route path='login' element={<LoginScreen />}></Route>
          <Route path='productsList' element={<ProductsListScreen />}></Route>
          <Route
            exact
            path='/product/:productId'
            element={<ProductScreen />}
          ></Route>
          <Route path='cart' element={<CartScreen />}></Route>
          <Route path='checkout' element={<CheckoutScreen />}></Route>
          <Route path="orders" element={<OrdersScreen />}></Route>
          <Route path="image" element={<ProductScreenTest />}></Route>
          <Route path='*' element={<HomeScreen />}></Route>
        </Routes>
        <FooterLayout />

        {/* <Test></Test> */}
        {/* <BannerComponent></BannerComponent> */}
        {/* <HomeScreen></HomeScreen> */}
        {/* <LoginScreen></LoginScreen> */}
        {/* <ProductsListScreen></ProductsListScreen> */}
      </BrowserRouter>
    </>
  );
}
