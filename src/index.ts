import express from 'express';

const app = express();

const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Hello from backend with TypeScript!');
});

app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});
