const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'rideshare'
});

db.connect((err) => {

    if(err){
        console.log('Database Error');
    }else{
        console.log('Database Connected');
    }

});

module.exports = db;