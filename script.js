// ===== Könyvtár objektum =====
const Konyvtar = {
  konyvek: [],

  hozzaad(konyv) {
    konyv.kolcsonozve = false;
    this.konyvek.push(konyv);
  },

  kolcsonoz(id) {
    const k = this.konyvek.find(k => k.azonosito === id);
    if (!k) return alert("Nincs ilyen könyv!");
    if (k.kolcsonozve) return alert("A könyv már ki van kölcsönözve!");
    k.kolcsonozve = true;
  },

  visszavesz(id) {
    const k = this.konyvek.find(k => k.azonosito === id);
    if (!k) return alert("Nincs ilyen könyv!");
    if (!k.kolcsonozve) return alert("A könyv nincs kölcsönözve!");
    k.kolcsonozve = false;
  },

  torol(id) {
    const index = this.konyvek.findIndex(k => k.azonosito === id);
    if (index === -1) return alert("Nincs ilyen könyv!");
    this.konyvek.splice(index, 1);
  },

  szerzoSzerint(szerzo) {
    return this.konyvek.filter(k =>
      k.szerzo.toLowerCase().includes(szerzo.toLowerCase())
    );
  },

  elerheto() {
    return this.konyvek.filter(k => !k.kolcsonozve);
  },

  kolcsonzott() {
    return this.konyvek.filter(k => k.kolcsonozve);
  },

  osszesKonyv() {
    return this.konyvek.length;
  },

  kolcsonzottDarab() {
    return this.konyvek.filter(k => k.kolcsonozve).length;
  }
};

// ===== DOM elemek =====
const titleInput = document.getElementById("titleInput");
const authorInput = document.getElementById("authorInput");
const yearInput = document.getElementById("yearInput");
const addBookBtn = document.getElementById("addBookBtn");

const bookIdInput = document.getElementById("bookIdInput");
const borrowBookBtn = document.getElementById("borrowBookBtn");
const returnBookBtn = document.getElementById("returnBookBtn");
const deleteBookBtn = document.getElementById("deleteBookBtn");

const authorFilterInput = document.getElementById("authorFilterInput");
const filterByAuthorBtn = document.getElementById("filterByAuthorBtn");
const availableBooksBtn = document.getElementById("availableBooksBtn");
const borrowedBooksBtn = document.getElementById("borrowedBooksBtn");

const bookList = document.getElementById("bookList");
const totalBooksSpan = document.getElementById("totalBooks");
const borrowedBooksSpan = document.getElementById("borrowedBooks");

// ===== Lista frissítése =====
function frissitLista(konyvek = Konyvtar.konyvek) {
  bookList.innerHTML = "";

  if (konyvek.length === 0) {
    const li = document.createElement("li");
    li.textContent = "Nincs könyv a listában.";
    bookList.appendChild(li);
    return;
  }

  konyvek.forEach(k => {
    const li = document.createElement("li");
    li.textContent = `${k.azonosito}: ${k.cim} – ${k.szerzo} (${k.kiadasEve})${k.kolcsonozve ? " [Kölcsönözve]" : ""}`;
    bookList.appendChild(li);
  });
}

// ===== Statisztika =====
function frissitStat() {
  totalBooksSpan.textContent = Konyvtar.osszesKonyv();
  borrowedBooksSpan.textContent = Konyvtar.kolcsonzottDarab();
}

// ===== Könyv hozzáadása =====
addBookBtn.addEventListener("click", () => {
  const cim = titleInput.value.trim();
  const szerzo = authorInput.value.trim();
  const ev = parseInt(yearInput.value);

  if (!cim || !szerzo || !ev) {
    alert("Minden mezőt ki kell tölteni!");
    return;
  }

  const ujId =
    Konyvtar.konyvek.length > 0
      ? Math.max(...Konyvtar.konyvek.map(k => k.azonosito)) + 1
      : 1;

  Konyvtar.hozzaad({
    azonosito: ujId,
    cim,
    szerzo,
    kiadasEve: ev
  });

  titleInput.value = "";
  authorInput.value = "";
  yearInput.value = "";

  frissitLista();
  frissitStat();
});

// ===== Könyv műveletek =====
borrowBookBtn.addEventListener("click", () => {
  const id = parseInt(bookIdInput.value);
  if (!id) return alert("Adj meg egy érvényes azonosítót!");
  Konyvtar.kolcsonoz(id);
  frissitLista();
  frissitStat();
});

returnBookBtn.addEventListener("click", () => {
  const id = parseInt(bookIdInput.value);
  if (!id) return alert("Adj meg egy érvényes azonosítót!");
  Konyvtar.visszavesz(id);
  frissitLista();
  frissitStat();
});

deleteBookBtn.addEventListener("click", () => {
  const id = parseInt(bookIdInput.value);
  if (!id) return alert("Adj meg egy érvényes azonosítót!");
  Konyvtar.torol(id);
  frissitLista();
  frissitStat();
});

// ===== Szűrés =====
filterByAuthorBtn.addEventListener("click", () => {
  const szerzo = authorFilterInput.value.trim();
  if (!szerzo) return alert("Adj meg egy szerzőt!");
  frissitLista(Konyvtar.szerzoSzerint(szerzo));
});

availableBooksBtn.addEventListener("click", () => {
  frissitLista(Konyvtar.elerheto());
});

borrowedBooksBtn.addEventListener("click", () => {
  frissitLista(Konyvtar.kolcsonzott());
});

// ===== Kezdeti állapot =====
frissitLista();
frissitStat();
