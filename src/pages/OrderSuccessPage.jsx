import React from 'react';

function OrderSuccessPage() {
  const styles = {
    header: {
      position: 'relative',
      width: '100vw',
      height: '100vh',
      overflow: 'hidden',
      backgroundColor: '#CE2829',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-start',
      margin: 0,
      padding: 0,
    },
    header__hero: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      zIndex: 2,
      marginTop: '4rem',
    },
    header__logo: {
      width: '363px',
      marginBottom: '15rem',
    },
    header__title: {
      color: '#FFFFFF',
      fontFamily: "'Roboto Condensed', sans-serif",
      fontSize: '5.375rem',
      fontWeight: '300',
      lineHeight: '1.2',
      letterSpacing: '1.5px',
      margin: 0,
      textTransform: 'uppercase',
    },
  };

  return (
    <div style={styles.header}>
      <div style={styles.header__hero}>
        <img
          src="/images/iteration-1-images/logo.svg"
          alt="Teknolojik Yemekler"
          style={styles.header__logo}
        />
        <h1 style={styles.header__title}>
          TEBRİKLER!
          <br />
          SİPARİŞİNİZ ALINDI!
        </h1>
      </div>
    </div>
  );
}

export default OrderSuccessPage;
