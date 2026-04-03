import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import OrderFormPage from './pages/OrderFormPage';
import OrderSuccessPage from './pages/OrderSuccessPage';
import Footer from "./components/Footer.jsx"


import './App.css';
import "./styles/reset.css";
import "./styles/responsive.css"
import { useState } from 'react';

function App() {
  const [orderResponse, setOrderResponse] = useState("");

  return (
    <Router>
      <Switch>
        <Route exact path="/">
          <HomePage />
          <Footer />
        </Route>
        <Route path="/order">
          <OrderFormPage setOrderResponse={setOrderResponse} />
          <Footer />
        </Route>
        <Route path="/success">
          <OrderSuccessPage orderResponse={orderResponse} />
        </Route>
      </Switch>
    </Router>
  );
}

export default App;
