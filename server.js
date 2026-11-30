import pool from "./db.js"
import express from "express"

const app = express()
const port = 3002

app.use(express.static('public'));

app.get('/api/members', async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM 'members'")
        res.json(result.rows);
    } catch (error) {
        console.log(error.message);
        res.status(500).json({error: "något gick fel"})
        
    }
})

app.listen(port, () => {console.log("den körs på " + port );
})
