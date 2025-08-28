

import { adicionarRotas } from './rotas.js';

import 'dotenv/config'
import express from 'express'
import cors from 'cors'
const api = express();
api.use(express.json());


adicionarRotas(api);

const PORT = process.env.PORT;
api.listen(PORT, () => console.log("\x1b[34m✔ API subiu na porta " + PORT + "\x1b[0m"));