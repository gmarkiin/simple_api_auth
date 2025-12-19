const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => res.json({ message: 'Olá do servidor!' }));

app.get('/api/v1/authorization', (req, res) => {
    const authorization = Math.random() < 0.5;
    res.json({ authorization });
});

app.get('/health', (req, res) => res.json({ status: 'ok', ts: Date.now() }));

app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
