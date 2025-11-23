const express = require('express');
const router = express.Router();
const { rentals } = require('../data/mockRentals'); // ovdje importamo iz data
const { izracunBrojaDana } = require('../utils/dateUtils');
const { boats } = require('../data/mockData');

// POST new rental
router.post('/', (req, res) => {
    const { boatId, customerName, rentalStartDate, rentalEndDate } = req.body;

    const boat = boats.find(b => b.id === boatId);
    if (!boat) return res.status(404).json({ message: 'Brod nije pronađen' });

    const brojDana = izracunBrojaDana(rentalStartDate, rentalEndDate);
    if (brojDana <= 0) return res.status(400).json({ message: 'Datum završetka ne smije biti prije datuma početka najma' });

    const ranijiNajam = rentals.find(r => r.boatId === boatId &&
        ((new Date(r.rentalStartDate) <= new Date(rentalEndDate)) &&
         (new Date(r.rentalEndDate) >= new Date(rentalStartDate)))
    );
    if (ranijiNajam) return res.status(409).json({ message: 'Brod je već unajmljen u zadanom periodu' });

    const totalPrice = brojDana * boat.cijenaPoDanu;
    const newId = rentals.length > 0 ? rentals[rentals.length - 1].id + 1 : 1;

    const newRental = { id: newId, boatId, customerName, rentalStartDate, rentalEndDate, totalPrice };
    rentals.push(newRental);

    res.status(201).json({ message: 'Najam uspješno kreiran', rental: newRental });
});

router.patch('/:id', (req, res) => {
    const rentalId = parseInt(req.params.id);
    const { rentalEndDate, rentalStartDate } = req.body;

    const rental = rentals.find(r => r.id === rentalId);
    if (!rental) return res.status(404).json({ message: 'Najam nije pronađen' });

    const brojDana = izracunBrojaDana(rentalStartDate, rentalEndDate);
    if (brojDana <= 0) return res.status(400).json({ message: 'Datum završetka ne smije biti prije datuma početka najma' });

    rental.rentalEndDate = rentalEndDate;
    rental.rentalStartDate = rentalStartDate;

    const boat = boats.find(b => b.id === rental.boatId);
    rental.totalPrice = brojDana * boat.cijenaPoDanu;

    res.status(200).json({ message: 'Najam uspješno ažuriran', rental });
});

module.exports = router;
