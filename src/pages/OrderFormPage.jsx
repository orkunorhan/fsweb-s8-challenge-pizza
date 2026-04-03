import React, { useEffect, useState } from 'react';
import Checkbox from '../components/Checkbox';
import axios from 'axios';
import { useHistory, Link } from 'react-router-dom';
import '../styles/OrderFormPage.css';

const malzemelerList = [
  'Pepperoni',
  'Sucuk',
  'Pastırma',
  'Tavuk Izgara',
  'Mantar',
  'Soğan',
  'Mozzarella',
  'Beyaz Peynir',
  'Domates',
  'Jalapeno',
  'Kırmızı Biber',
  'Zeytin',
  'Mısır',
  'Roka',
];

const errorMessages = {
  isim: 'Lütfen isminizi en az 3 karakter olarak girin',
  boyut: 'Pizza boyutu seçmelisiniz',
  hamur: 'Hamur kalınlığı seçmelisiniz',
  malzemelerMin: 'En az 4 malzeme seçmelisiniz',
  malzemelerMax: 'En fazla 10 malzeme seçebilirsiniz',
};

const initialFormValue = {
  boyut: '',
  hamur: '',
  malzemeler: [],
  isim: '',
  not: '',
};

const initialErrors = {
  isim: '',
  boyut: '',
  hamur: '',
  malzemeler: '',
};

export default function OrderFormPage(props) {
  const { setOrderResponse } = props;
  const [form, setForm] = useState(initialFormValue);
  const [errors, setErrors] = useState(initialErrors);
  const [isValid, setIsValid] = useState(false);
  const [apiError, setApiError] = useState('');
  const [adet, setAdet] = useState(1);
  const history = useHistory();

  const pizzaFiyat = 85.5;
  const malzemeFiyat = 5;
  const toplamMalzemeFiyati = form.malzemeler.length * malzemeFiyat;
  const toplamFiyat = (pizzaFiyat + toplamMalzemeFiyati) * adet;

  const validate = (name, value) => {
    if (name === 'isim' && value.trim().length < 3) return errorMessages.isim;
    if (name === 'boyut' && !value) return errorMessages.boyut;
    if (name === 'hamur' && !value) return errorMessages.hamur;
    if (name === 'malzemeler') {
      if (value.length < 4) return errorMessages.malzemelerMin;
      if (value.length > 10) return errorMessages.malzemelerMax;
    }
    return '';
  };

  useEffect(() => {
    const isimHata = validate('isim', form.isim);
    const boyutHata = validate('boyut', form.boyut);
    const hamurHata = validate('hamur', form.hamur);
    const malzemelerHata = validate('malzemeler', form.malzemeler);

    const formValid = !isimHata && !boyutHata && !hamurHata && !malzemelerHata;

    setIsValid(formValid);
  }, [form]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    //console.log(`${name}: ${value}`);
    setForm({ ...form, [name]: value });
    setErrors({
      ...errors,
      [name]: validate(name, value),
    });
  };

  const handleCheckbox = (event) => {
    const { value, checked } = event.target;
    //console.log(`${value}: ${checked}`);
    let guncelMalzemeler;

    if (checked) {
      guncelMalzemeler = [...form.malzemeler, value];
      //console.log('Malzeme Listesi:', guncelMalzemeler);
    } else {
      guncelMalzemeler = form.malzemeler.filter((item) => item !== value);
      //console.log('Malzeme Listesi:', guncelMalzemeler);
    }
    setForm({ ...form, malzemeler: guncelMalzemeler });
    setErrors({
      ...errors,
      malzemeler: validate('malzemeler', guncelMalzemeler),
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    //console.log('Form submit:', form);
    if (!isValid) return;

    setApiError('');

    const orderData = {
      ...form,
      pizzaAdı: "Position Absolute Acı Pizza",
      malzemeUcreti: (toplamMalzemeFiyati * adet),
      toplamFiyat: toplamFiyat,
      pizzaAdet: adet,
    };

    axios
      .post('https://reqres.in/api/pizza', orderData, {
        //reqres-free-v1
        headers: {
          'x-api-key': 'reqres-free-v1',
        },
      })
      .then((response) => {
        console.log('POST response:', response.data);
        setForm(initialFormValue);
        setErrors(initialErrors);
        setOrderResponse(response.data)
        history.push('/success');
      })
      .catch((error) => {
        console.error('API error:', error);
        setApiError(
          'Sipariş gönderilirken bir hata oluştu. Lütfen tekrar deneyin.'
        );
      });
  };

  return (
    <div className="order-page">
      <div className="upper-section">
        <header className="header-order">
          <div className="header__hero">
            <img src="/images/iteration-1-images/logo.svg" alt="Logo" className="header__logo" />
          </div>
        </header>

        <div className="banner-container">
          <img src="/images/iteration-2-images/pictures/form-banner.png" alt="Banner" className="banner-img" />
        </div>

        <div className="content-container">
          <nav className="header__nav">
            <Link to="/">Anasayfa</Link> - <Link to="/order" className="header__nav-active">Sipariş Oluştur</Link>
          </nav>

          <section className="pizza-info">
            <h2 className="pizza-info__title">Position Absolute Acı Pizza</h2>
            <div className="pizza-info__row">
              <span className="pizza-info__price">85.50₺</span>
              <div className="pizza-info__rating"><span>4.9</span><span>(200)</span></div>
            </div>
            <p className="pizza-info__desc">
              Frontend Dev olarak hala position:absolute kullanıyorsan bu çok
              acı pizza tam sana göre. Pizza, domates, peynir ve genellikle
              çeşitli diğer malzemelerle kaplanmış, daha sonra geleneksel olarak
              odun ateşinde bir fırında yüksek sıcaklıkta pişirilen, genellikle
              yuvarlak, düzleştirilmiş mayalı buğday bazlı hamurdan oluşan
              İtalyan kökenli lezzetli bir yemektir.
            </p>
          </section>
        </div>
      </div>

      <div className="lower-section">
        <div className="content-container">
          <form onSubmit={handleSubmit} className="order-form">

            <section className="order-form__selection">
              <div className="order-form__group">
                <h3 className="order-form__label">Boyut Seç <span className="required">*</span></h3>
                {errors.boyut && <p className="error-message">{errors.boyut}</p>}
                <div className="order-form__radio-list">
                  {['S', 'M', 'L'].map((boyutSecimi) => (
                    <label key={boyutSecimi} className="container-radio">
                      <input type="radio" name="boyut" value={boyutSecimi} checked={form.boyut === boyutSecimi} onChange={handleChange} />
                      <span className="checkmark-radio">{boyutSecimi}</span>
                    </label>
                  ))}
                </div>

              </div>

              <div className="order-form__group">
                <h3 className="order-form__label">Hamur Seç <span className="required">*</span></h3>
                {errors.hamur && <p className="error-message">{errors.hamur}</p>}
                <select name="hamur" className="order-form__select" onChange={handleChange} value={form.hamur}>
                  <option value="" >Hamur Kalınlığı Seç</option>
                  <option value="ince">İnce</option>
                  <option value="kalın">Kalın</option>
                </select>

              </div>
            </section>

            <section className="order-form__section">
              <h3 className="order-form__label">Ek Malzemeler</h3>

              {errors.malzemeler && <p className="error-message">{errors.malzemeler}</p>}
              <p className="order-form__subtext">En fazla 10 malzeme seçebilirsiniz. 5₺</p>

              <div className="order-form__grid">
                {malzemelerList.map((malzeme) => (
                  <Checkbox
                    key={malzeme}
                    label={malzeme}
                    value={malzeme}
                    checked={form.malzemeler.includes(malzeme)}
                    onChange={handleCheckbox}
                  />
                ))}
              </div>
            </section>

            <section className="order-form__section">
              <h3 className="order-form__label">Ad Soyad</h3>
              {errors.isim && <p className="error-message">{errors.isim}</p>}
              <input
                name="isim"
                className={`order-form__input ${errors.isim ? 'input-error' : ''}`}
                placeholder="Adınız Soyadınız"
                value={form.isim}
                onChange={handleChange}
              />


              <h3 className="order-form__label" style={{ marginTop: '20px' }}>
                Sipariş Notu
              </h3>
              <textarea
                name="not"
                className="order-form__textarea"
                placeholder="Siparişine eklemek istediğin bir not var mı?"
                value={form.not}
                onChange={handleChange}
              />
            </section>

            <hr className="order-form__divider" />

            {apiError && <p className="error-message">{apiError}</p>}

            <div className="order-form__footer">
              <div className="order-form__counter">
                <button type="button" onClick={() => adet > 1 && setAdet(adet - 1)}>-</button>
                <div className="order-form__counter-value">{adet}</div>
                <button type="button" onClick={() => setAdet(adet + 1)}>+</button>
              </div>

              <div className="order-form__summary">
                <h4 className="summary-title">Sipariş Toplamı</h4>
                <div className="summary-row">
                  <span>Seçimler</span>
                  <span>{(toplamMalzemeFiyati * adet).toFixed(2)}₺</span>
                </div>
                <div className="summary-row total">
                  <span>Toplam</span>
                  <span>{toplamFiyat.toFixed(2)}₺</span>
                </div>
                <button type="submit" className="order-form__submit" disabled={!isValid}>SİPARİŞ VER</button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}


