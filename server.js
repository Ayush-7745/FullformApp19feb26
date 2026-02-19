const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// mysql connection 
const con = mysql.createConnection({
    host: "sql12.freesqldatabase.com",
    user: "sql12817493",
    password: "rHW8zfPlGc", // Make sure this matches your MySQL password
    database: "sql12817493"
});

// API Route to fetch full form 
// FIX 1: Added ':acronym' to the URL so the server knows where to get the value
app.get("/get-fullform/:acronym", (req, res) => {
    const sql = "SELECT fullform FROM acronyms WHERE acronym = ?";
    
    // FIX 2: Changed 'res.params' to 'req.params' (req = request coming in)
    con.query(sql, [req.params.acronym.toUpperCase()], (error, result) => {
        // FIX 3: Changed 'if(err)' to 'if(error)' to match your variable name
        if (error) {
            return res.status(500).json(error);
        }
        
        if (result.length > 0) {
            res.json({ fullform: result[0].fullform });
        } else {
            res.json({ fullform: "Not found in database" });
        }
    });
});

// FIX 4: Made the log match the actual port you are listening on (5000)
app.listen(5000, () => console.log("ready to serve @ 5000"));