const express = require('express');
const app = express();
const cors = require('cors');
const port = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello world')
})

const users = [
    {id: 1, name : 'Rasel', email : 'rasel@gmail.com' },
    {id: 2, name : 'Mehedi', email: 'mehedi@gmail.com'},
    {id: 3, name : 'Antor', email: 'antor@gmail.com'}
]
app.get ('/users', (req, res) => {
    res.send(users)
});

app.post('/users', (req, res) => {
    console.log('users post method');
    console.log(req.body);
    const newUser = req.body;
    newUser.id = users.length + 1;
    // add data to the database
    users.push(newUser);
    res.send(newUser);
})



app.listen(port, () => {
    console.log(`example listening on port ${port}`)
})