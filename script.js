const Konyvtar = {
  konyvek: [],

  hozzaad(konyv) {
    this.konyvek = [
      ...this.konyvek,
      { ...konyv, kolcsonozve: false }
    ];
  },

  torol(id) {
    this.konyvek = this.konyvek.filter(
      k => k.azonosito !== id
    );
  },

  kolcsonoz(id) {
    this.konyvek = this.konyvek.map(k =>
      k.azonosito === id
        ? { ...k, kolcsonozve: true }
        : k
    );
  },

  visszavesz(id) {
    this.konyvek = this.konyvek.map(k =>
      k.azonosito === id
        ? { ...k, kolcsonozve: false }
        : k
    );
  },

  elerheto() {
    return this.konyvek.filter(k => !k.kolcsonozve);
  },

  kolcsonzott() {
    return this.konyvek.filter(k => k.kolcsonozve);
  },

  szerzoSzerint(szerzo) {
    return this.konyvek.filter(k => k.szerzo === szerzo);
  },

  osszesKonyv() {
    return this.konyvek.length;
  },

  kolcsonzottDarab() {
    return this.konyvek.reduce(
      (db, k) => k.kolcsonozve ? db + 1 : db,
      0
    );
  }
};


Konyvtar.hozzaad({
  azonosito: 1,
  cim: "A kőszívű ember fiai",
  szerzo: "Jókai Mór",
  kiadasEve: 1869
});

Konyvtar.hozzaad({
  azonosito: 2,
  cim: "Az aranyember",
  szerzo: "Jókai Mór",
  kiadasEve: 1872
});

Konyvtar.kolcsonoz(1);

console.log("Összes:", Konyvtar.osszesKonyv());
console.log("Kölcsönzött:", Konyvtar.kolcsonzottDarab());
console.log("Elérhető:", Konyvtar.elerheto());
