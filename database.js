import postgres from "postgres";   // npm install postgres

const sql = postgres ("postgres://user:user@192.168.1.15:5433/backend");   //postgres://user:senha@ip:porta/banco

export default sql;  //exporta a conexão com o banco de dados

