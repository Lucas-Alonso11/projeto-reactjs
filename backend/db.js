const mysql = require ('mysql2/promise')
const pool =mysql.createPool({
    host: 'localhost',       // substitua pelo host do seu banco de dados
    user: 'root',            // substitua pelo seu usuário do MySQL
    password: '123456',    // substitua pela sua senha do MySQL
    database: 'aulalogin'    // substitua pelo nome do seu banco de dados

})

module.exports =pool