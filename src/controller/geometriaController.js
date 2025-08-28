import { Router } from "express";
const endpoints = Router();

// Geometria de um quadrado
endpoints.get('/geometria/quadrado/:lado', (req, resp) => {
  let lado = Number(req.params.lado);
  let area = lado * lado;
  let perimetro = lado * 4;

  resp.send({
    area: area,
    perimetro: perimetro
  });
});

// Geometria de um triângulo
endpoints.get('/geometria/triangulo/:base/:altura', (req, resp) => {
  let base = Number(req.params.base);   // <-- corrigido aqui
  let altura = Number(req.params.altura); // <-- e aqui
  let area = (base * altura) / 2;
  let perimetro = base * 3;

  resp.send({
    area: area,
    perimetro: perimetro
  });
});

export default endpoints;
