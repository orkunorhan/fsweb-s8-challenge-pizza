/* global describe, it, cy, beforeEach */

describe('Teknolojik Yemekler - Pizza Sipariş Formu Testleri', () => {
  beforeEach(() => {
    // Arrange
    cy.visit('http://localhost:5173/order');
  });

  it('İsim alanına metin girilebiliyor mu?', () => {
    // Act
    cy.get('input[name="isim"]').type('orkun kökçü');

    // Assert
    cy.get('input[name="isim"]').should('have.value', 'orkun kökçü');
  });

  it('İsim 3 karakterden azsa hata mesajı görünüyor mu?', () => {
    // Act
    cy.get('input[name="isim"]').type('Or');

    // Assert
    cy.contains('Lütfen isminizi en az 3 karakter olarak girin').should(
      'be.visible'
    );
    cy.get('.order-form__submit').should('be.disabled');
  });

  it('Birden fazla malzeme seçilebiliyor mu?', () => {
    // Arrange
    const extraMalzeme = ['Pepperoni', 'Mantar', 'Zeytin', 'Mısır'];

    // Act
    cy.get('input[type="checkbox"]').check(extraMalzeme);

    // Assert
    cy.get('input[type="checkbox"]:checked').should('have.length', 4);
  });

  it("Malzeme sayısı 10'u geçerse hata mesajı veriyor mu?", () => {
    // Arrange
    const maxMalzemeSiniri = [
      'Pepperoni',
      'Sucuk',
      'Pastırma',
      'Mantar',
      'Soğan',
      'Mozzarella',
      'Domates',
      'Jalapeno',
      'Zeytin',
      'Mısır',
      'Roka',
    ];

    // Act
    cy.get('input[type="checkbox"]').check(maxMalzemeSiniri);

    // Assert
    cy.contains('En fazla 10 malzeme seçebilirsiniz').should('be.visible');
    cy.get('.order-form__submit').should('be.disabled');
  });

  it("Malzeme sayısı 4'ten azsa buton disabled kalıyor mu?", () => {
    // Arrange
    cy.get('input[name="isim"]').type('Orkun Kökçü');
    cy.get('input[type="radio"][value="Orta"]').check();
    cy.get('select[name="hamur"]').select('ince');

    // Act
    cy.get('input[type="checkbox"]').check(['Pepperoni', 'Mantar']);

    // Assert
    cy.contains('En az 4 malzeme seçmelisiniz').should('be.visible');
    cy.get('.order-form__submit').should('be.disabled');
  });

  it('Boyut ve Hamur seçilmediğinde form gönderilemiyor mu?', () => {
    // Act
    cy.get('input[name="isim"]').type('Orkun Kökçü');
    cy.get('input[type="checkbox"]').check([
      'Pepperoni',
      'Mantar',
      'Zeytin',
      'Mısır',
    ]);

    // Assert
    cy.get('.order-form__submit').should('be.disabled');
  });

  it("Adet sayacı artırılıp azaltılabiliyor mu ve 1'in altına düşmüyor mu?", () => {
    // Arrange
    cy.get('.order-form__counter-value').should('contain', '1');

    // Act
    cy.get('button').contains('+').click().click(); // 3 oldu
    cy.get('button').contains('-').click().click().click().click();

    // Assert
    cy.get('.order-form__counter-value').should('contain', '1');
  });

  it('Fiyat hesaplaması adet artışına göre güncelleniyor mu?', () => {
    // Arrange
    cy.get('.total span').last().should('contain', '85.50');

    // Act
    cy.get('button').contains('+').click();

    // Assert
    cy.get('.total span').last().should('contain', '171.00');
  });

  it('Form başarıyla gönderilip Success sayfasına yönlendiriyor mu?', () => {
    // Arrange
    cy.get('input[name="isim"]').type('Orkun Kökçü');
    cy.get('input[type="radio"][value="Orta"]').check();
    cy.get('select[name="hamur"]').select('ince');
    cy.get('input[type="checkbox"]').check([
      'Pepperoni',
      'Mantar',
      'Zeytin',
      'Mısır',
    ]);

    // Act
    cy.get('.order-form__submit').should('not.be.disabled').click();

    // Assert
    cy.url().should('include', '/success');
    cy.contains('TEBRİKLER').should('be.visible');
  });
});
