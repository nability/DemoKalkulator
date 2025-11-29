const {tambah, kurang, kali, bagi} = require('../src/mathFunctions');

describe('Fungsi Matematika', () => {

  it('menambahkan dua bilangan positif', () => {
    expect(tambah(1, 2)).toBe(3);
  });
  it('mengurangi dua bilangan positif', () => {
    expect(kurang(5, 3)).toBe(2);
  });
  it('mengalikan dua bilangan positif', () => {
    expect(kali(4, 3)).toBe(12);
  });
  it('membagi dua bilangan positif', () => {
    expect(bagi(10, 2)).toBe(5);
  });
});
