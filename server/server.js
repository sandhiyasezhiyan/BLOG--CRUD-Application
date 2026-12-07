
import express from 'express'
import mysql from 'mysql'
import cors from 'cors'
import multer from 'multer'
import path from 'path'

const app = express();
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

app.use('/uploads', express.static('uploads'));
app.use(cors());
app.use(express.json());

const db = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Sandhiya@1808',
    database: 'blog_db'
});

console.log("MySQL connected successfully");

app.get('/', (req, res) => {
    const sql = "SELECT * FROM posts";

    db.query(sql, (err, result) => {
        if (err) {
            return res.json({ Message: "Error inside the server" });
        }
        return res.json(result);
    });
});
app.post('/create', upload.single('img'), (req, res) => {
    const sql = "INSERT INTO posts (title, content, img) VALUES (?, ?, ?)";

    const values = [
        req.body.title,
        req.body.content,
        req.file ? req.file.filename : null
    ];
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    db.query(sql, values, (err, result) => {
        if (err) {
            return res.json({ Message: "Error inserting data" });
        }

        return res.json({ Message: "Post inserted successfully" });
    });
});

app.delete('/delete/:id', (req, res) => {
    const sql = "DELETE FROM posts WHERE id = ?";

    db.query(sql, [req.params.id], (err, result) => {
        if (err) {
            return res.json({ Message: "Error deleting data" });
        }

        return res.json({ Message: "Post deleted successfully" });
    });
});
app.put('/update/:id', upload.single('img'), (req, res) => {
    let sql;
    let values;

    if (req.file) {
        sql = "UPDATE posts SET title = ?, content = ?, img = ? WHERE id = ?";
        values = [
            req.body.title,
            req.body.content,
            req.file.filename,
            req.params.id
        ];
    } else {
        sql = "UPDATE posts SET title = ?, content = ? WHERE id = ?";
        values = [
            req.body.title,
            req.body.content,
            req.params.id
        ];
    }

    db.query(sql, values, (err, result) => {
        if (err) {
            return res.json({ Message: "Error updating data" });
        }

        return res.json({ Message: "Post updated successfully" });
    });
});

const PORT = 8081;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

export default db;
