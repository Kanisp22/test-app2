const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;


app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));


app.post('/api/ask', (req, res) => {
const q = (req.body.q || '').trim();
if (!q) return res.status(400).json({ error: 'No question provided' });


const googleSearch = 'https://www.google.com/search?q=' + encodeURIComponent(q);
const answer = `I can help with "${q}". Try these steps:\n\n1) Clarify what you want.\n2) Search resources.\n\nHere's a Google search link: ${googleSearch}`;


res.json({ query: q, answer, google: googleSearch, note: 'Demo helper' });
});


app.get('/', (req, res) => {
res.sendFile(path.join(__dirname, 'public', 'index.html'));
});


app.listen(port, () => {
console.log(`Test App listening at http://0.0.0.0:${port}`);
});