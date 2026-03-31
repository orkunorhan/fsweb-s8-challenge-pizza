import React from 'react';
import { useHistory } from 'react-router-dom';

function HomePage() {
  const history = useHistory();

  return (
    <div>
      <h1>Teknolojik Yemekler</h1>

      <button onClick={() => history.push('/order')}>Sipariş Ver 🍕</button>
    </div>
  );
}

export default HomePage;
