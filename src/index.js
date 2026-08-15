const express = require('express');
const Database = require('better-sqlite3');

// const username = 'sam';
// const password = 'hello123';

const database = new Database("database.db");
database.exec(`CREATE TABLE IF NOT EXISTS users (username TEXT PRIMARY KEY, password TEXT UNIQUE)`);
database.exec(`INSERT OR IGNORE INTO users (username, password) VALUES ('sam', 'hello123')`)


const app = express();
const port = 3000;
let currentUser = null;

app.use(express.json());

app.post('/api/login', (request, response) => {

    // Get user from request
    const attempedUser = request.body;

    // Get user from database
    const usersFromDatabase = database.prepare("SELECT * FROM users").all();
    const onlyDatabaseUser = usersFromDatabase[0];

    const attemptedUserString = JSON.stringify(attempedUser);
    const databaseUserString = JSON.stringify(onlyDatabaseUser);

    // Log in if user in database
    if (attemptedUserString === databaseUserString) {
        console.log('Login successful');
        currentUser = attempedUser;
    }
    else {
        console.log('User does not exist')
    }


})

app.get('/api/hello', (request, response) => {
    if (currentUser !== null) {
        console.log('Hello ' + currentUser.username);
    }
})

app.post('/api/logout', (request, response) => {
    if (currentUser !== null) {
        currentUser = null;
        console.log('User logged out');
    }
})

app.listen(port, () => console.log(`Listening on port ${port}...`));