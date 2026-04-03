import React from 'react';
import { Link } from "react-router-dom";
import "../styles/HomePage.css"

function HomePage() {

  return (
    <>
      <header className="header">
        <div className="header__hero">

          <img src="/images/iteration-1-images/logo.svg" alt="Teknolojik Yemekler Logo" className="header__logo" />

          <p className="header__subtitle">fırsatı kaçırma</p>

          <h1 className="header__title">
            KOD ACIKTIRIR <br />
            PIZZA, DOYURUR
          </h1>

          <Link to="/order" className="header__button">
            ACIKTIM
          </Link>
        </div>
      </header>

      <main className="main">
        <section className="categories">
          <div className="container">
            <ul className="categories__list">

              <li className="categories__item">
                <a href="#" className="categories__link">
                  <img src="/images/iteration-2-images/icons/1.svg" className="categories__icon" />
                  <span className="categories__text">YENİ! Kore</span>
                </a>
              </li>

              <li className="categories__item">
                <a href="#" className="categories__link">
                  <img src="/images/iteration-2-images/icons/2.svg" className="categories__icon" />
                  <span className="categories__text">Pizza</span>
                </a>
              </li>

              <li className="categories__item">
                <a href="#" className="categories__link">
                  <img src="/images/iteration-2-images/icons/3.svg" className="categories__icon" />
                  <span className="categories__text">Burger</span>
                </a>
              </li>

              <li className="categories__item">
                <a href="#" className="categories__link">
                  <img src="/images/iteration-2-images/icons/4.svg" className="categories__icon" />
                  <span className="categories__text">Kızartmalar</span>
                </a>
              </li>

              <li className="categories__item">
                <a href="#" className="categories__link">
                  <img src="/images/iteration-2-images/icons/5.svg" className="categories__icon" />
                  <span className="categories__text">Fast Food</span>
                </a>
              </li>

              <li className="categories__item">
                <a href="#" className="categories__link">
                  <img src="/images/iteration-2-images/icons/6.svg" className="categories__icon" />
                  <span className="categories__text">Gazlı İçecek</span>
                </a>
              </li>

            </ul>
          </div>
        </section>

        <section className="featured">
          <div className="container">

            <div className="featured__grid">

              <div className="featured__card featured__card--large">
                <img src="/images/iteration-2-images/cta/kart-1.png" className="featured__image" />
                <div className="featured__content">
                  <h3 className="featured__title featured__title--first">Özel <br /> Lezzetus</h3>
                  <p className="featured__desc">Position: Absolute Acı Burger</p>
                  <a href="#" className="featured__button">SİPARİŞ VER</a>
                </div>
              </div>

              <div className="featured__column">

                <div className="featured__card">
                  <img src="/images/iteration-2-images/cta/kart-2.png" className="featured__image" />
                  <div className="featured__content">
                    <h3 className="featured__title featured__title--second">Hackathlon <br /> Burger Menü</h3>
                    <a href="#" className="featured__button">SİPARİŞ VER</a>
                  </div>
                </div>

                <div className="featured__card">
                  <img src="/images/iteration-2-images/cta/kart-3.png" className="featured__image" />
                  <div className="featured__content">
                    <h3 className="featured__title featured__title--third">
                      <span className="featured__highlight">Çoooook</span> hızlı <br /> npm gibi kurye
                    </h3>
                    <a href="#" className="featured__button">SİPARİŞ VER</a>
                  </div>
                </div>

              </div>

            </div>

            <div className="featured__footer">
              <p className="featured__subtitle">en çok paketlenen menüler</p>
              <h2 className="featured__heading">Acıktıran Kodlara Doyuran Lezzetler</h2>
            </div>

          </div>
        </section>

        <section className="filters">
          <div className="container">
            <ul className="filters__list">

              <li className="filters__item">
                <a href="#" className="filters__link">
                  <img src="/images/iteration-2-images/icons/1.svg" className="filters__link--img" />
                  <span>Ramen</span>
                </a>
              </li>

              <li className="filters__item">
                <a href="#" className="filters__link">
                  <img src="/images/iteration-2-images/icons/2.svg" className="filters__link--img" />
                  <span>Pizza</span>
                </a>
              </li>

              <li className="filters__item">
                <a href="#" className="filters__link">
                  <img src="/images/iteration-2-images/icons/3.svg" className="filters__link--img" />
                  <span>Burger</span>
                </a>
              </li>

              <li className="filters__item">
                <a href="#" className="filters__link">
                  <img src="/images/iteration-2-images/icons/4.svg" className="filters__link--img" />
                  <span>French fries</span>
                </a>
              </li>

              <li className="filters__item">
                <a href="#" className="filters__link">
                  <img src="/images/iteration-2-images/icons/5.svg" className="filters__link--img" />
                  <span>Fast food</span>
                </a>
              </li>

              <li className="filters__item">
                <a href="#" className="filters__link">
                  <img src="/images/iteration-2-images/icons/6.svg" className="filters__link--img" />
                  <span>Soft drinks</span>
                </a>
              </li>

            </ul>
          </div>
        </section>

        <section className="products">
          <div className="container">

            <div className="products__grid">

              <div className="products__card">
                <img src="/images/iteration-2-images/pictures/food-1.png" className="products__image" />
                <div className="products__content">
                  <h3 className="products__title">Terminal Pizza</h3>
                  <div className="products__meta">
                    <span>4.9</span>
                    <span>(200)</span>
                    <span className="products__price">60₺</span>
                  </div>
                </div>
              </div>

              <div className="products__card">
                <img src="/images/iteration-2-images/pictures/food-2.png" className="products__image" />
                <div className="products__content">
                  <h3 className="products__title">Position Absolute Acı Pizza</h3>
                  <div className="products__meta">
                    <span>4.9</span>
                    <span>(200)</span>
                    <span className="products__price">60₺</span>
                  </div>
                </div>
              </div>

              <div className="products__card">
                <img src="/images/iteration-2-images/pictures/food-3.png" className="products__image" />
                <div className="products__content">
                  <h3 className="products__title">useEffect Tavuklu Burger</h3>
                  <div className="products__meta">
                    <span>4.9</span>
                    <span>(200)</span>
                    <span className="products__price">60₺</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </section>
      </main>
    </>
  );
}

export default HomePage;
