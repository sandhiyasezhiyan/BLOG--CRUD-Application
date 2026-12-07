import mysql from './mysql/promise';
const db=await mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'Sandhiya@1808',
    database:'blog_db'
});
console.log("MYSQL installed successfully");

export default db;