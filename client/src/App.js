import React from 'react';
import './App.css'
// import ReactDOM from 'react-dom';
import FooterLayout from './layouts/FooterLayout/FooterLayout';
import HeaderLayout from './layouts/HeaderLayout/HeaderLayout';
import HomeScreen from './screens/HomeScreen/HomeScreen';
import { BrowserRouter, Router, Switch, Route, Link, HashRouter } from 'react-router-dom';
import AuthScreen from './screens/AuthScreen/AuthScreen';
import ProductsListScreen from './screens/ProductsListScreen/ProductsListScreen';
import ProductScreen from './screens/ProductScreen/ProductScreen';
import CartScreen from './screens/CartScreen/CartScreen';
import CheckoutScreen from './screens/CheckoutScreen/CheckoutScreen';
import OrdersScreen from './screens/OrdersScreen/OrdersScreen';
import withAuthHoc from './hoc/WithAuthLayout';
import ProductScreenAdmin from './screens/Admin/ProductScreenAdmin';

export default function App() {
  return (
    <>
      <div className='App'>
        <HashRouter>
          <Switch>
            <Route path='/' component={GlobalLayout}></Route>
          </Switch>
        </HashRouter>
      </div>
    </>
  );
}

// TODO: needs to add withAuthHoc
{/* <Route path='/cart' exact component={withAuthHoc(CartScreen)}></Route> */ }

const GlobalLayout = (props) => {
  return <>
    <HeaderLayout history={props.history} />
    <Switch>
      <Route path="/auth" exact component={AuthScreen}></Route>
      <Route path="/productlist" exact component={ProductsListScreen}></Route>
      <Route path="/product/:productId" exact component={ProductScreen}></Route>
      <Route path="/cart" exact component={withAuthHoc(CartScreen)}></Route>
      <Route path="/checkout" exact component={CheckoutScreen}></Route>
      <Route path="/orders" exact component={OrdersScreen}></Route>
      <Route path="/admin" component={withAuthHoc(ProductScreenAdmin)}></Route>
      <Route path='*' component={HomeScreen}></Route>
    </Switch>
    <FooterLayout />
  </>
}
