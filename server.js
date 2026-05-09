const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json())

app.get('/', (req, res) => {
    res.send('Hello from Bekzod\'s first backend');
});

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestap: new Date() });
});

app.listen(PORT, () => {
    console.log(`server running on http://localhost:${PORT}/`);
});



