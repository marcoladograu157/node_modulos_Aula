import { Router } from "express";
const endpoints = Router();

endpoints.get('/boletim/media/:n1/:n2/:n3', (req, resp) => {
  let n1 = Number(req.params.n1);
  let n2 = Number(req.params.n2);
  let n3 = Number(req.params.n3);
  let media = (n1 + n2 + n3) / 3;
  let sit = media >= 6 ? 'Aprovado': 'DP';

  resp.send({
    media: media,
    situacao: sit
  })
})



export default endpoints;

