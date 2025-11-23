function izracunBrojaDana(datumPocetka = "2025-12-01", datumKraja = "2025-12-05") {
    const pocetak = new Date(datumPocetka);
    const kraj = new Date(datumKraja);

    if (kraj < pocetak) return 0;

    const razlikaMs = kraj - pocetak;
    const brojDana = Math.ceil(razlikaMs / (1000 * 60 * 60 * 24));

    return brojDana;
}

module.exports = { izracunBrojaDana };
