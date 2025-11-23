const express = require('express');
const boatsRouter = express.Router();
const { boats } = require('../data/mockData');

// GET all boats
boatsRouter.get('/', (req, res) => {
    if (boats.length === 0) return res.status(404).send('Nema dostupnih brodova');
    res.status(200).json(boats);
});

// GET boat by name
boatsRouter.get('/name/:naziv', (req, res) => {
    const naziv = req.params.naziv.toLowerCase();
    const boat = boats.find(b => b.naziv.toLowerCase() === naziv);
    if (!boat) return res.status(404).send('Brod nije pronađen');
    res.status(200).json(boat);
});

// POST new boat
const requiredKeys = ['naziv', 'tip', 'duljina', 'cijenaPoDanu', 'motor_hp'];

boatsRouter.post('/', (req, res) => {
    const newBoat = req.body;

    const bodyKeys = Object.keys(newBoat);
    const isValid = requiredKeys.every(key => bodyKeys.includes(key)) && bodyKeys.every(key => requiredKeys.includes(key));
    if (!isValid) return res.status(400).send('Nedostaju obavezna polja');

    const exist = boats.find(b => b.naziv.toLowerCase() === newBoat.naziv.toLowerCase());
    if (exist) return res.status(409).send('Brod s tim nazivom već postoji');

    newBoat.id = boats.length > 0 ? boats[boats.length - 1].id + 1 : 1;
    boats.push(newBoat);
    res.status(201).json(newBoat);
});

module.exports = boatsRouter;
