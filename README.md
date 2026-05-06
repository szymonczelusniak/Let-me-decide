# 🧠 Let-me-decide

> Lokalny system AI do generowania, oceny i iteracyjnego ulepszania pomysłów.

---

## 📌 Opis projektu

**Let-me-decide** to lokalne narzędzie oparte o AI, które wspiera proces podejmowania decyzji oraz generowania pomysłów. System działa w pętli: użytkownik definiuje cel, AI generuje sugestie, a następnie są one oceniane i ulepszane w kolejnych iteracjach.

Projekt skupia się na prostym, ale skutecznym mechanizmie feedback loop, który pozwala „ewoluować” pomysły w czasie.

---

## ⚙️ Funkcjonalności

* Generowanie sugestii na podstawie celu (goal)
* System ocen (rating 1–5)
* Iteracyjne ulepszanie słabszych pomysłów
* Zachowanie historii decyzji
* Lokalna architektura (możliwość użycia lokalnych modeli AI)

---

## 🧪 TODO
- dodac history z listą wszystkich poprzednich, i jesli wartosc ma zostac to ocena tez, nie ze jak cos dostaje 5 to na kolejnym votingu ma domyslne 0 (powinno miec domyslne 5), 
- dodac wpisywanie swojego Goalu na samym początku,taka "runda 0" gdzie rateingi są wyłączone graficznie, 
- mozliwosc dopisywania swoich feelingow dot. response'u, 1 3 5 naprawic pozycje, 
- Polepszyc UI, 
- Dodac okienko historii w lewym/prawym dolnym rogu, 
- Dodac settingsy z podpinaniem modelu,

---

## 🧩 Jak działa system

1. Użytkownik definiuje **cel (goal)**
2. AI generuje 5 sugestii
3. Użytkownik ocenia każdą sugestię (1–5)
4. System:

    * zachowuje dobre sugestie
    * zastępuje słabe
    * generuje nową iterację

---

## 🛡️ Prawa autorskie

© 2026 Let-me-decide. Wszelkie prawa zastrzeżone.

Ten projekt stanowi autorską implementację i koncepcję systemu.

* Zakaz kopiowania, rozpowszechniania oraz tworzenia pochodnych implementacji bez zgody autora
* Zakaz wykorzystania komercyjnego bez uprzedniej zgody

W przypadku chęci użycia projektu lub jego elementów – wymagany kontakt z autorem.

---
