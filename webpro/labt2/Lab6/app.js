const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static('public'));

app.get('/', (req, res) => {
	res.send('Hello backend!');
});

let bookId = 2;
const books = [
	{ id: 1, title: 'DSA' }
];

app.post('/books', (req, res) => {
	const title = req.body?.title;

	if (typeof title !== 'string' || !title.trim()) {
		return res.status(400).json({ error: 'Title required' });
	}

	const book = { id: bookId++, title: title.trim() };
	books.push(book);

	res.status(201).json(book);
});

app.get('/books', (req, res) => {
	res.json(books);
});

app.listen(3000, () => {
	console.log('http://localhost:3000');
});