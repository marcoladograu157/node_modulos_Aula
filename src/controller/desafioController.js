import { Router } from "express";
const endpoints = Router();

// Pedido de um açaí
// Exemplo: http://localhost:5010/acai/tamanho/medio
endpoints.post('/acai/tamanho/:tamanho', (req, resp) => {
  let tamanho = req.params.tamanho.toLowerCase();
  let desconto = Number(req.body.desconto);

  let preco = 0;

  // Define preço base pelo tamanho do açaí
  if (tamanho === 'pequeno') {
    preco = 13.5;
  } else if (tamanho === 'medio') {
    preco = 15;
  } else if (tamanho === 'grande') {
    preco = 17.5;
  } else {
    return resp.status(400).send({ erro: 'Tamanho inválido. Use pequeno, medio ou grande.' });
  }

  // Valida desconto (0 a 50)
  if (isNaN(desconto) || desconto < 0 || desconto > 50) {
    return resp.status(400).send({ erro: 'Desconto inválido. Deve ser um número entre 0 e 50.' });
  }

  let valorDesconto = preco * (desconto / 100);
  let valorFinal = preco - valorDesconto;

  resp.send({
    tamanho,
    precoBase: preco,
    desconto,
    valorDesconto,
    valorFinal
  });
});

export default endpoints;
