const SERVER = "http://127.0.0.1:3000";

// haal alle films op van de server
export async function haalFilmsOp() {
  const antwoord = await fetch(`${SERVER}/films`);
  return await antwoord.json();
}

// stuur een nieuwe film naar de server
export async function voegFilmToe(gegevens) {
  const antwoord = await fetch(`${SERVER}/films`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(gegevens), // object omzetten naar tekst om op te sturen
  });
  return await antwoord.json();
}
