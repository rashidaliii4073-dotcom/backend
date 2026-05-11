const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();

app.use(cors());
app.use(express.json());

/* TEST */

app.get('/', (req,res)=>{

    res.send('RideShare Backend Working');

});

/* REGISTER */

app.post('/register', (req,res)=>{

    const {
        fullname,
        email,
        phone,
        cnic,
        password,
        role
    } = req.body;

    const sql = `
    INSERT INTO users
    (fullname,email,phone,cnic,password,role)
    VALUES (?,?,?,?,?,?)
    `;

    db.query(sql,
    [fullname,email,phone,cnic,password,role],
    (err,result)=>{

        if(err){
            res.json({
                message:'Registration Failed'
            });
        }else{
            res.json({
                message:'User Registered'
            });
        }

    });

});

/* LOGIN */

app.post('/login', (req,res)=>{

    const {email,password} = req.body;

    const sql = `
    SELECT * FROM users
    WHERE email=? AND password=?
    `;

    db.query(sql,[email,password],
    (err,result)=>{

        if(result.length > 0){

            res.json({
                message:'Login Success'
            });

        }else{

            res.json({
                message:'Invalid Email or Password'
            });

        }

    });

});

/* START SERVER */

app.listen(5000, ()=>{

    console.log('Server Running on Port 5000');

});