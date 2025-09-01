import _ from "/assets/js/underscore-min.js";

/*
    2C = two of clubs    (Treboles)
    2D = two of diamonds (diamante)
    2H = two of hearts   (corazones)
    2S = two of spades   (espada)

*/

const crearDeck = () => {
  let deck = [];
  const tipos = ["C", "D", "H", "S"];
  const cartasespeciales = ["A", "J", "K", "Q"];

  for (let i = 2; i <= 10; i++) {
    tipos.forEach((tipo) => {
      deck.push(i + tipo);
    });
  }

  cartasespeciales.forEach((carta) => {
    tipos.forEach((tipo) => {
      deck.push(carta + tipo);
    });
  });

  deck = _.shuffle(deck);

  return deck;
};

const pedirCarta = (baraja) => baraja.length != 0 ? [baraja.pop(), baraja] : ["No hay mas Cartas", baraja];

const valorCarta = (carta) => isNaN(carta[0])? carta[0] == "A"? 11: 10: parseInt(carta.substring(0, carta.length - 1));


let deck = crearDeck();
let carta;
[carta, deck] = pedirCarta(deck);
let valor = valorCarta(carta);
let contador = 0;

console.log(deck);
console.log(carta);
console.log(valor);

document.querySelector('form');




//10 









