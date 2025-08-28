import { Router } from "express";
const endpoints = Router();

// Soma
//paremetros de rota (params) para usar com o get
// http://localhost:5010/calculadora/somar/10/5

endpoints.get('/calculadora/somar/:n1/:n2', (req, resp) => {
  let n1 = Number(req.params.n1);
  let n2 = Number(req.params.n2);
  let resultado = n1 + n2;


  if (isNaN(n1) || isNaN(n2)) {
    return resp.status(400).send({ erro: 'n1 e n2 devem ser números válidos.' });
  }
  

  resp.send({
    operacao: "soma",
    resultado: resultado
  });
});

// Subtração
//parametros de consulta (query) para usar com o get
// http://localhost:5010/calculadora/subtrair?n1=10&n2=5

endpoints.get('/calculadora/subtrair', (req, resp) => {
  let n1 = Number(req.query.n1);
  let n2 = Number(req.query.n2);
  let resultado = n1 - n2;


  if (isNaN(n1) || isNaN(n2)) {
    return resp.status(400).send({ erro: 'n1 e n2 devem ser números válidos.' });
  }


  resp.send({
    operacao: "subtração",
    resultado: resultado
  });
});

// Multiplicação
// parametros de body nao pode ser usado com o get , somente com o post
// http://localhost:5010/calculadora/multiplicar
// corpo: { "n1": 10, "n2": 5 }

endpoints.post('/calculadora/multiplicar', (req, resp) => {
  let { n1, n2 } = req.body;

  n1 = Number(n1);
  n2 = Number(n2);

  if (isNaN(n1) || isNaN(n2)) {
    return resp.status(400).send({ erro: 'n1 e n2 devem ser números válidos.' });
  }

  let resultado = n1 * n2;

  resp.send({
    operacao: 'multiplicação',
    resultado: resultado
  });
});

// Divisão
// vamos fazer de body aqui tambem para praticar
// http://localhost:5010/calculadora/dividir

endpoints.post('/calculadora/dividir', (req, resp) => {
 
let {n1,n2} = req.body;

 n1 = Number (n1);
 n2 = Number (n2);

  if (n2 === 0) {
    return resp.status(400).send({
      erro: "Não é possível dividir por zero."
    });
  }

  let resultado = n1 / n2;

  resp.send({
    operacao: "divisão",
    resultado: resultado
  });
});

//porcetagem
// http://localhost:5010/calculadora/porcentagem
// corpo: { "n1": 10, "n2": 5 } - 10% de 5

endpoints.post('/calculadora/porcentagem', (req, resp) => {
  let { n1, n2 } = req.body;
  n1 = Number(n1);
  n2 = Number(n2);
  if (isNaN(n1) || isNaN(n2)) {
    return resp.status(400).send({ erro: 'n1 e n2 devem ser números válidos.' });
  }
  let resultado = (n1 / 100) * n2;
  resp.send({
    operacao: 'porcentagem',
    resultado: resultado
  })
});



export default endpoints;
