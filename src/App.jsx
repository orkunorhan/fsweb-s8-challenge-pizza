import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import OrderFormPage from './pages/OrderFormPage';
import OrderSuccessPage from './pages/OrderSuccessPage';

import './App.css';

function App() {
  return (
    <Router>
      <Switch>
        <Route exact path="/">
          <HomePage />
        </Route>
        <Route path="/order">
          <OrderFormPage />
        </Route>
        <Route path="/success">
          <OrderSuccessPage />
        </Route>
      </Switch>
    </Router>
  );
}

export default App;
