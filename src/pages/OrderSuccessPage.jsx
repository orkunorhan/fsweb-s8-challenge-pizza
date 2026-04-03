import React from 'react';
import '../styles/OrderSuccessPage.css';

function OrderSuccessPage(props) {
  const { orderResponse } = props;

  if (!orderResponse) {
    return (
      <div className="success-container" style={{ justifyContent: 'center' }}>
        <p style={{ fontFamily: "Barlow", fontSize: "2rem" }}>Sipariş bilgisi yükleniyor...</p>
      </div>
    );
  }

  return (
    <div className="success-container">
      <img
        src="/images/iteration-1-images/logo.svg"
        alt="Teknolojik Yemekler"
        className="success-logo"
      />

      <div className="success-hero">
        <p className="success-slogan">lezzetin yolda</p>
        <h1 className="success-main-title">SİPARİŞ ALINDI</h1>

        <div className="success-divider"></div>

        <div className="success-pizza-name">Position Absolute Acı Pizza</div>

        <div className="success-box">
          <div>Adet: <strong className='success-box-text'>{orderResponse.pizzaAdet}</strong></div>
          <div>Boyut: <strong className='success-box-text'>{orderResponse.boyut}</strong></div>
          <div>Hamur: <strong className='success-box-text'>{orderResponse.hamur}</strong></div>
          <div>Ek Malzemeler: <strong className='success-box-text'>{orderResponse.malzemeler?.join(', ')}</strong></div>
        </div>

        <div className="success-summary-card">
          <h4 className="success-summary-title">Sipariş Toplamı</h4>
          <div className="success-summary-row">
            <span>Seçimler</span>
            <span>{orderResponse.malzemeUcreti?.toFixed(2)}₺</span>
          </div>
          <div className="success-summary-total">
            <span>Toplam</span>
            <span>{orderResponse.toplamFiyat?.toFixed(2)}₺</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderSuccessPage;
