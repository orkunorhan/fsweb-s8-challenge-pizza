import React, { useState } from 'react';
import Checkbox from '../components/Checkbox';

function OrderFormPage() {
  const [form, setForm] = useState({
    boyut: '',
    hamur: '',
    malzemeler: [],
    isim: '',
    not: '',
  });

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

  const handleChange = (event) => {
    const { name, value } = event.target;
    console.log(`${name}: ${value}`);
    setForm({ ...form, [name]: value });
  };

  const handleCheckbox = (event) => {
    const { value, checked } = event.target;

    console.log(`${value}: ${checked}`);

    if (checked) {
      const yeniMalzemeler = [...form.malzemeler, value];
      console.log('Yeni malzemeler listesi:', yeniMalzemeler);
      setForm({ ...form, malzemeler: yeniMalzemeler });
    } else {
      const yeniMalzemeler = form.malzemeler.filter((item) => item !== value);
      console.log('Yeni malzemeler listesi:', yeniMalzemeler);
      setForm({ ...form, malzemeler: yeniMalzemeler });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log('Form submit:', form);
  };

  return (
    <div>
      <h1>Sipariş Oluştur</h1>

      <form onSubmit={handleSubmit}>
        <h3>Boyut Seç</h3>
        <label>
          <input
            type="radio"
            name="boyut"
            value="küçük"
            onChange={handleChange}
          />
          Küçük
        </label>
        <label>
          <input
            type="radio"
            name="boyut"
            value="orta"
            onChange={handleChange}
          />
          Orta
        </label>
        <label>
          <input
            type="radio"
            name="boyut"
            value="büyük"
            onChange={handleChange}
          />
          Büyük
        </label>

        <h3>Hamur Seç</h3>
        <select name="hamur" value={form.hamur} onChange={handleChange}>
          <option value="">Hamur Kalınlığı</option>
          <option value="ince">İnce</option>
          <option value="kalın">Kalın</option>
        </select>

        <h3>Ek Malzemeler</h3>
        <p>En fazla 10 malzeme seçebilirsiniz. 5₺</p>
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

        <br />
        <br />

        <h3>Ad Soyad</h3>
        <input
          name="isim"
          placeholder="Adınız Soyadınız"
          value={form.isim}
          onChange={handleChange}
        />

        <br />
        <br />

        <h3>Sipariş Notu</h3>
        <textarea
          name="not"
          placeholder="Siparişine eklemek istediğin bir not var mı?"
          value={form.not}
          onChange={handleChange}
        />

        <br />
        <br />
        <button type="submit">Sipariş Ver</button>
      </form>
    </div>
  );
}

export default OrderFormPage;
