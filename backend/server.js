import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

// film is een basisklasse, je geeft titel genre en jaar mee en je krijgt een object terug
class Film {
  constructor(titel, genre, jaar) {
    if (!titel) throw new Error("titel is verplicht");
    this.id = Date.now();
    this.titel = titel;
    this.genre = genre;
    this.jaar = Number(jaar);
    this.type = "film";
  }
}

// serie erft alles van film maar voegt seizoenen toe
class Serie extends Film {
  constructor(titel, genre, jaar, seizoenen) {
    super(titel, genre, jaar); // roept de constructor van film aan
    this.seizoenen = Number(seizoenen);
    this.type = "serie";
  }
}

// startlijst met voorbeeldfilms en series
const lijst = [
  new Serie("The Manipulated", "K-Drama, Actie", 2025, 1),
  new Serie("Trigger", "Thriller", 2025, 1),
  new Film("Delibal", "Romantiek, Drama", 2015),
  new Serie("Bloodhounds", "Actie, Thriller", 2023, 2),
];

// stuur de volledige lijst terug als iemand /films opvraagt
app.get("/films", (req, res) => {
  res.json(lijst);
});

// voeg een nieuwe film of serie toe als iemand iets opstuurt
app.post("/films", (req, res) => {
  const { titel, genre, jaar, seizoenen } = req.body;

  if (!titel) {
    return res.status(400).json({ fout: "titel is verplicht" });
  }

  // als er seizoenen zijn is het een serie, anders een film
  let nieuw;
  if (seizoenen) {
    nieuw = new Serie(titel, genre, jaar, seizoenen);
  } else {
    nieuw = new Film(titel, genre, jaar);
  }

  lijst.push(nieuw);
  res.status(201).json(nieuw); // 201 betekent succesvol aangemaakt
});

app.listen(3000, () => {
  console.log("server draait op http://localhost:3000");
});
