const express = require('express');
const app = express();

app.get('/dog', async (req, res) => {
    try {
        const response = await fetch(
            'https://dog.ceo/api/breeds/image/random'
        );
        const data = await response.json();
        res.json(data);
    } catch (error) {
        res.status(500).send('API Error');
    }
});

app.listen(30050, () => {
    console.log('Server started');
});


