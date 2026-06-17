const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Flight search endpoint
app.post('/api/search-flights', async (req, res) => {
    const { from, to, depart } = req.body;

    try {
        const API_KEY = 'YOUR_API_KEY_HERE';
        const url = `http://api.aviationstack.com/v1/flights?access_key=${API_KEY}&dep_iata=${from}&arr_iata=${to}&flight_date=${depart}`;

        const response = await fetch(url);
        const data = await response.json();
        res.json(data.data);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch flights' });
    }
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));