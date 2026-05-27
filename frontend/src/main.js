import { haalFilmsOp, voegFilmToe } from "./api.js";

// sla de filmlijst op in de browser zodat ze bewaard blijft na herladen
function slaOp(films) {
  localStorage.setItem("films", JSON.stringify(films));
}

// laad de opgeslagen films terug uit de browser
function laadUitBrowser() {
  return JSON.parse(localStorage.getItem("films")) || [];
}

let films = [];

// toon alle films op de pagina als html elementen
function toonFilms(films) {
  const lijst = document.getElementById("film-lijst");
  lijst.innerHTML = ""; // leeg eerst de lijst

  for (const film of films) {
    const li = document.createElement("li");
    li.className = "film-kaart";

    // badge toont of het een film of serie is
    let badgetekst;
    let badgeklasse;
    if (film.type === "serie") {
      badgetekst = "serie s" + film.seizoenen;
      badgeklasse = "badge badge-serie";
    } else {
      badgetekst = "film";
      badgeklasse = "badge badge-film";
    }

    li.innerHTML = `
      <span class="${badgeklasse}">${badgetekst}</span>
      <div class="film-info">
        <p class="film-titel">${film.titel}</p>
        <p class="film-genre">${film.genre}</p>
      </div>
      <span class="film-jaar">${film.jaar}</span>
    `;

    lijst.appendChild(li);
  }

  // update de tellers bovenaan
  document.getElementById("stat-totaal").textContent = films.length;
  document.getElementById("stat-films").textContent = films.filter(
    (f) => f.type === "film",
  ).length;
  document.getElementById("stat-series").textContent = films.filter(
    (f) => f.type === "serie",
  ).length;
}

// voeg een film toe aan de lijst en ververs de pagina
function voegToeAanLijst(film) {
  films.push(film);
  slaOp(films);
  toonFilms(films);
}

// luister naar het formulier
document
  .getElementById("film-formulier")
  .addEventListener("submit", async (e) => {
    e.preventDefault(); // pagina niet herladen

    const gegevens = {
      titel: document.getElementById("titel").value,
      genre: document.getElementById("genre").value,
      jaar: document.getElementById("jaar").value,
      seizoenen: document.getElementById("seizoenen").value || null,
    };

    const nieuw = await voegFilmToe(gegevens);

    if (nieuw) {
      voegToeAanLijst(nieuw);
      e.target.reset(); // formulier leegmaken
    }
  });

// bij het laden: kijk eerst in de browser, anders vraag de server
const opgeslagen = laadUitBrowser();

// bij het laden: altijd de server vragen voor de meest recente lijst
const vanServer = await haalFilmsOp();
films = vanServer;
slaOp(films);
toonFilms(films);
