const express = require('express');
const app = express();
const cors = require('cors');
const port = process.env.PORT || 8000;

//middleware 
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello from users world!')
})

const users = [
    { id: 1, name: 'john doe', email: 'john@gmail.com' },
    { id: 2, name: 'jim doe', email: 'jim@gmail.com' },
    { id: 3, name: 'jane doe', email: 'jane@gmail.com' },
]


app.get('/users', (req, res) => {
    res.send(users);
})

app.post('/users', (req, res) => {
    console.log('data in the request:', req.body);
    const newUser = req.body;
    newUser.id = users.length + 1;
    users.push(newUser);
    res.send({ success: true, data: newUser, message: "Post method is working" });
})

app.get('/products', (req, res) => {
    res.send('Products are jumping up');
})

app.listen(port, () => {
    console.log(`server is running on port ${port}`);
})