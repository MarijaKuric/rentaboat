const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

app.use(express.json());

// Root endpoint
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Routers
const boatsRouter = require('./routes/boatsRouter');
const rentalsRouter = require('./routes/rentalsRouter');

app.use('/boats', boatsRouter);
app.use('/rentals', rentalsRouter);

app.listen(port, () => {
    console.log(`Server sluša na http://localhost:${port}`);
});
