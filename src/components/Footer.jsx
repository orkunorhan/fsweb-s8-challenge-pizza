import React from 'react';
import '../styles/Footer.css';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer__top">

                    <div className="footer__contact">
                        <img src="/images/iteration-2-images/footer/logo-footer.svg" className="footer__logo" />

                        <ul className="footer__contact-list">
                            <li>
                                <img src="images/iteration-2-images/footer/icons/icon-1.png" />
                                <span>341 Londonderry Road,<br />Istanbul Türkiye</span>
                            </li>

                            <li>
                                <img src="images/iteration-2-images/footer/icons/icon-3.png" />
                                <span>aciktim@teknolojikyemekler.com</span>
                            </li>

                            <li>
                                <img src="images/iteration-2-images/footer/icons/icon-2.png" />
                                <span>+90 216 123 45 67</span>
                            </li>
                        </ul>
                    </div>

                    <div className="footer__menu">
                        <h3 className="footer__title">Hot Menu</h3>

                        <ul className="footer__links">
                            <li><a href="#">Terminal Pizza</a></li>
                            <li><a href="#">5 Kişilik Hackathlon Pizza</a></li>
                            <li><a href="#">useEffect Tavuklu Pizza</a></li>
                            <li><a href="#">Beyaz Console Frosty</a></li>
                            <li><a href="#">Testler Geçti Mutlu Burger</a></li>
                            <li><a href="#">Position Absolute Acı Burger</a></li>
                        </ul>
                    </div>

                    <div className="footer__instagram">
                        <h3 className="footer__title">Instagram</h3>

                        <ul className="footer__grid">
                            <li><img src="/images/iteration-2-images/footer/insta/li-0.png" /></li>
                            <li><img src="/images/iteration-2-images/footer/insta/li-1.png" /></li>
                            <li><img src="/images/iteration-2-images/footer/insta/li-2.png" /></li>
                            <li><img src="/images/iteration-2-images/footer/insta/li-3.png" /></li>
                            <li><img src="/images/iteration-2-images/footer/insta/li-4.png" /></li>
                            <li><img src="/images/iteration-2-images/footer/insta/li-5.png" /></li>
                        </ul>
                    </div>

                </div>
            </div>

            <div className="footer__bottom">
                <div className="container">
                    <div className="footer__bottom-inner">
                        <span>© 2023 Teknolojik Yemekler.</span>
                        <a href="#" className="footer__social">
                            <i className="fa-brands fa-x-twitter"></i>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}