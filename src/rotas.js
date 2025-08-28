import calculadoraController from './controller/calculadoraControler.js'
import boletimController from './controller/boletinhoController.js'
import geometriaController from './controller/geometriaController.js'

export function adicionarRotas(api) {
  api.use(calculadoraController);
  api.use(boletimController);
  api.use(geometriaController); 
}