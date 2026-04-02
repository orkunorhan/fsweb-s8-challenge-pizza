import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import OrderFormPage from './pages/OrderFormPage';
import OrderSuccessPage from './pages/OrderSuccessPage';

import './App.css';
import { useState } from 'react';

function App() {
  const [orderResponse, setOrderResponse] = useState("");

  return (
    <Router>
      <Switch>
        <Route exact path="/">
          <HomePage />
        </Route>
        <Route path="/order">
          <OrderFormPage setOrderResponse={setOrderResponse} />
        </Route>
        <Route path="/success">
          <OrderSuccessPage orderResponse={orderResponse} />
        </Route>
      </Switch>
    </Router>
  );
}

export default App;
