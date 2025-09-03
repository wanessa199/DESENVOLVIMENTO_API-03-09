import express from "express"
import cors from "cors"
import { conn } from "./config/sequelize.js"

import path from "node:path";
import {fileURLToPath} from 'node:url';


// TABELAS
import './models/association.js'

// ROTAS
import autorRoutes from "./routes/autorRoutes.js"
import livroRoutes from "./routes/livroRouter.js"

conn
    .sync()
    .then(() => {
        console.log("Banco de dados conectado 🧚")
    })
    .catch((error) => console.log(error))


//INICIA O EXPRESS ANTES DE USAR 'APP'
const app = express();

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)



app.use(cors({
    origin: "*",
    methods: ["GET", "POST", "PATCH", "PUT", "DELETE"],
    credentials: true,
}))
app.use(express.json()); //aceitar receber JSON
app.use(express.urlencoded({extended: true})) //Aceita receber arquivos


app.use("/public", express.static(path.join(__dirname, '../public')))
//{alter: true} - atualiza a tabela | {force: true} - recria o banco

// USAR/REGISTRAR AS ROTAS
app.use("/api/autores", autorRoutes)
app.use("/api/livros", livroRoutes)


app.get("/", (request, response) => {
    response.status(200).json({ mensagem: "Olá, Mundo!" })
})

export default app