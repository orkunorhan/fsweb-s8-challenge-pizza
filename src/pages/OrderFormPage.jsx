import React, { useEffect, useState } from 'react';
import Checkbox from '../components/Checkbox';
import axios from 'axios';
import { useHistory } from 'react-router-dom';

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
  boyut: 'Boyut seçmelisiniz',
  hamur: 'Hamur seçmelisiniz',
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

export default function OrderFormPage() {
  const [form, setForm] = useState(initialFormValue);

  const [errors, setErrors] = useState(initialErrors);

  const [isValid, setIsValid] = useState(false);

  const [apiError, setApiError] = useState('');

  const history = useHistory();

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
    const formValid =
      !validate('isim', form.isim) &&
      !validate('boyut', form.boyut) &&
      !validate('hamur', form.hamur) &&
      !validate('malzemeler', form.malzemeler);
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
      //console.log('Yeni malzemeler listesi:', guncelMalzemeler);
    } else {
      guncelMalzemeler = form.malzemeler.filter((item) => item !== value);
      //console.log('Yeni malzemeler listesi:', guncelMalzemeler);
    }
    setForm({ ...form, malzemeler: guncelMalzemeler });
    setErrors({
      ...errors,
      malzemeler: validate('malzemeler', guncelMalzemeler),
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log('Form submit:', form);
    if (!isValid) return;

    setApiError('');

    axios
      .post('https://reqres.in/api/pizza', form, {
        headers: {
          'x-api-key': 'reqres-free-v1',
        },
      })
      .then((response) => {
        console.log('POST response:', response.data);
        setForm(initialFormValue);
        setErrors(initialErrors);
        history.push('/success'); // Başarılıysa yönlendir
      })
      .catch((err) => {
        console.error('API error:', err);
        setApiError(
          'Sipariş gönderilirken bir hata oluştu. Lütfen tekrar deneyin.'
        );
      });
  };

  return (
    <div>
      <h1>Sipariş Oluştur</h1>
      <form onSubmit={handleSubmit}>
        <h3>Boyut Seç *</h3>
        {['küçük', 'orta', 'büyük'].map((item) => (
          <label key={item} htmlFor={`boyut-${item}`}>
            <input
              type="radio"
              id={`boyut-${item}`}
              name="boyut"
              value={item}
              checked={form.boyut === item}
              onChange={handleChange}
            />
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </label>
        ))}
        {errors.boyut && <p style={{ color: 'red' }}>{errors.boyut}</p>}

        <h3>Hamur Seç *</h3>
        <label htmlFor="hamur">
          Hamur Kalınlığı:{' '}
          <select
            id="hamur"
            name="hamur"
            value={form.hamur}
            onChange={handleChange}
          >
            <option value="">Seçiniz</option>
            <option value="ince">İnce</option>
            <option value="kalın">Kalın</option>
          </select>
        </label>
        {errors.hamur && <p style={{ color: 'red' }}>{errors.hamur}</p>}

        <h3>Ek Malzemeler</h3>
        <p>En fazla 10 malzeme seçebilirsiniz. 5₺</p>
        {errors.malzemeler && (
          <p style={{ color: 'red' }}>{errors.malzemeler}</p>
        )}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '10px',
          }}
        >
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

        <h3>Ad Soyad</h3>
        <label htmlFor="isim">
          <input
            id="isim"
            name="isim"
            placeholder="Adınız Soyadınız"
            value={form.isim}
            onChange={handleChange}
          />
        </label>
        {errors.isim && <p style={{ color: 'red' }}>{errors.isim}</p>}

        <h3>Sipariş Notu</h3>
        <textarea
          name="not"
          placeholder="Siparişine eklemek istediğin bir not var mı?"
          value={form.not}
          onChange={handleChange}
        />

        <br />
        <br />
        <button type="submit" disabled={!isValid}>
          Sipariş Ver
        </button>

        {apiError && <p style={{ color: 'red' }}>{apiError}</p>}
      </form>
    </div>
  );
}
