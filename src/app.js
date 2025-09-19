const express = require('express');
const tiqueteraRoutes = require('./routes/tiqueteraRoutes');

const app = express();
app.use(express.json());

app.use('/api/tiqueteras', tiqueteraRoutes);

app.use((err, req, res, next) => {
    console.error(err);
    res.status(err.status || 500).json({ error: err.message || 'Server error' });
});

module.exports = app;
