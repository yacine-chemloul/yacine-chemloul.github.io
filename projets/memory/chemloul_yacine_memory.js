var premierClique = false;
var enAttente = false; // Vrai pendant que deux cartes différentes sont affichées
var indiceCarteCliquee;
var tableau = document.getElementById('memoryTable');
var score = 0; // Score initial
var nombreDePaires = 8; // Nombre total de paires de cartes
var images = ['ananas.png', 'cerise.png', 'citron.png', 'fraise.png', 'orange.png', 'pasteque.png', 'raisin.png', 'tomate.png'];

// Mélanger les images de fruits au début de la partie
melangerCartes(images);

// Tableau pour stocker les positions des fruits
var positionsFruits = [];

function melangerCartes(array) {
  var currentIndex = array.length, tempValue, randomIndex;

  // Tant qu'il reste des éléments à mélanger
  while (0 !== currentIndex) {
    // Sélectionner un élément restant
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex -= 1;

    // Échanger avec l'élément actuel
    tempValue = array[currentIndex];
    array[currentIndex] = array[randomIndex];
    array[randomIndex] = tempValue;
  }

  return array;
}

function verifier(x, y) {
  var carte = tableau.rows[x].cells[y];

  // Ignorer une carte déjà retournée, ou un clic pendant l'attente
  if (enAttente || carte.innerHTML !== '') return;

  if (!premierClique) {
    premierClique = true;
    indiceCarteCliquee = [x, y];
    afficherFruit(carte, positionsFruits[x][y]);
  } else {
    afficherFruit(carte, positionsFruits[x][y]);

    if (carte.innerHTML !== tableau.rows[indiceCarteCliquee[0]].cells[indiceCarteCliquee[1]].innerHTML) {
      enAttente = true;
      setTimeout(function () {
        cacherCarte(carte);
        cacherCarte(tableau.rows[indiceCarteCliquee[0]].cells[indiceCarteCliquee[1]]);
        premierClique = false;
        enAttente = false;
      }, 1000);
    } else {
      score++; // Incrémenter le score si les cartes sont identiques
      document.getElementById('score').innerText = "Score: " + score; // Mettre à jour l'affichage du score
      premierClique = false;

      if (score === nombreDePaires) {
        afficherMessageBravo(); // Afficher le message "Bravo" si toutes les paires sont trouvées
      }
    }
  }
}

function afficherFruit(carte, indice) {
  var img = document.createElement('img');
  img.src = images[indice];
  carte.innerHTML = ''; // Supprimer le contenu HTML existant de la cellule
  carte.appendChild(img); // Ajouter l'image à la cellule
}

function cacherCarte(carte) {
  carte.innerHTML = ''; // Laisser l'image visible
  carte.style.backgroundColor = 'transparent'; // Définir le fond comme transparent
}

function afficherMessageBravo() {
  var message = document.createElement('div');
  message.innerText = "Bravo ! Vous êtes le roi des fruits !!!.";
  document.getElementById('messageBravo').appendChild(message); // Ajout du message à l'élément messageBravo
}

document.addEventListener("DOMContentLoaded", function() {
  // Créer un tableau de positions aléatoires pour les fruits
  var positions = [];
  for (var i = 0; i < nombreDePaires * 2; i++) {
    positions.push(i % (nombreDePaires));
  }
  melangerCartes(positions);

  var index = 0;
  for (var x = 0; x < tableau.rows.length; x++) {
    positionsFruits[x] = [];
    for (var y = 0; y < tableau.rows[x].cells.length; y++) {
      positionsFruits[x][y] = positions[index];
      index++;
      cacherCarte(tableau.rows[x].cells[y]);
    }
  }
});

