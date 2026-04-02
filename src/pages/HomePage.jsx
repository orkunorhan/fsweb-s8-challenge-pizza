import React from 'react';
import { useHistory } from 'react-router-dom';

function HomePage() {
  const history = useHistory();

  const styles = {
    header: {
      position: 'relative',
      width: '100vw',
      height: '100vh',
      overflow: 'hidden',
      backgroundImage: 'url("/images/iteration-1-images/home-banner.png")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-start',
      margin: 0,
      padding: 0,
    },
    hero: {
      textAlign: 'center',
      zIndex: 2,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      marginTop: '4rem',
    },
    logo: {
      width: '363px',
      marginBottom: '2.5rem',
    },
    title: {
      color: '#FFFFFF',
      fontFamily: '"Roboto Condensed", sans-serif',
      fontSize: '5.375rem',
      fontWeight: '300',
      lineHeight: '5.75rem',
      letterSpacing: '1.5px',
      margin: '0 0 2rem 0',
    },
    button: {
      color: 'black',
      backgroundColor: '#fdc913',
      padding: '1.2rem 4rem',
      borderRadius: '999px',
      fontFamily: '"Barlow", sans-serif',
      fontSize: '1.2rem',
      fontWeight: '600',
      border: 'none',
      cursor: 'pointer',
    },
  };

  return (
    <div style={styles.header}>
      <div style={styles.hero}>
        <img
          src="/images/iteration-1-images/logo.svg"
          alt="Teknolojik Yemekler"
          style={styles.logo}
        />

        <h1 style={styles.title}>
          KOD ACIKTIRIR <br />
          PİZZA, DOYURUR
        </h1>

        <button
          id="order-pizza"
          style={styles.button}
          onClick={() => history.push('/order')}
        >
          ACIKTIM
        </button>
      </div>
    </div>
  );
}

export default HomePage;
