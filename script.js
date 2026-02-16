// =============================================================================
// JUEGO RPG 
// Calabozos Javascript - Versión Mejorada Octubre 2025
// Desarrolladores: Isamel, Dr. Garcia, Aquino, Diego
// Colaboradores: Comunidad de Desarrolladores de Código Abierto
// Licencia: MIT
// =============================================================================

let xp = 0;
let health = 100;
let gold = 50;
let currentWeapon = 0;
let fighting;
let monsterHealth;
let inventory = ["Palo"];
let level = 1;

// Referencias DOM
const button1 = document.querySelector('#button1');
const button2 = document.querySelector("#button2");
const button3 = document.querySelector("#button3");
const text = document.querySelector("#text");
const xpText = document.querySelector("#xpText");
const healthText = document.querySelector("#healthText");
const goldText = document.querySelector("#goldText");
const monsterStats = document.querySelector("#monsterStats");
const monsterName = document.querySelector("#monsterName");
const monsterHealthText = document.querySelector("#monsterHealth");
const fondo = document.body;

// Armas con mejor balanceo y descripciones
const weapons = [
  { name: 'Palo', power: 5, description: 'Un simple palo de madera' },
  { name: 'Daga', power: 30, description: 'Una daga afilada y ligera' },
  { name: 'Hacha', power: 50, description: 'Un hacha pesada de dos filos' },
  { name: 'Espada', power: 100, description: 'Una espada legendaria' },
  { name: 'Espada Mágica', power: 150, description: 'Una espada imbuida con poder mágico' }
];

// ACTUALIZADO: Nuevos monstruos con fondos propios y recompensas balanceadas
const monsters = [
  {
    name: "Slime",
    level: 2,
    health: 15,
    maxHealth: 15,
    description: "Una criatura viscosa y pequeña",
    goldReward: 5,
    xpReward: 3,
    background: 'url(img/slime.jpeg)'
  },
  {
    name: "Dientes de Sable",
    level: 8,
    health: 60,
    maxHealth: 60,
    description: "Un felino prehistórico feroz",
    goldReward: 15,
    xpReward: 8,
    background: 'url(img/dientesSable.jpeg)'
  },
  {
    name: "No Muerto",
    level: 12,
    health: 100,
    maxHealth: 100,
    description: "Un guerrero caído que ha regresado de la tumba",
    goldReward: 25,
    xpReward: 12,
    background: 'url(img/noMuerto.jpeg)'
  },
  {
    name: "Dragón",
    level: 20,
    health: 300,
    maxHealth: 300,
    description: "El terror alado que amenaza el reino",
    goldReward: 50,
    xpReward: 30,
    background: 'url(img/peleaDragon.jpeg)'
  }
];

// Ubicaciones del juego
const locations = [
  {
    name: "town square",
    "button text": ["Ir a la Tienda", "Ir a la Cueva", "Luchar Contra el Dragón"],
    "button functions": [goStore, goCave, fightDragon],
    text: "Estás en la plaza del pueblo. Ves un cartel que dice \"Tienda\".",
    fondo: 'url(img/pueblo.jpeg)'
  },
  {
    name: "store",
    "button text": ["Comprar 10 de Salud (10 Oro)", "Comprar Arma (30 Oro)", "Ir a la Plaza del Pueblo"],
    "button functions": [buyHealth, buyWeapon, goTown],
    text: "Entras a la tienda. El comerciante te saluda con una sonrisa.",
    fondo: 'url(img/tienda.jpeg)'
  },
  {
    name: "cave",
    "button text": ["Pelear contra Slime", "Pelear contra Dientes de Sable", "Pelear contra No Muerto"],
    "button functions": [fightSlime, fightBeast, fightUndead],
    text: "Entras a la cueva. Ves algunos monstruos acechando en las sombras.",
    fondo: 'url(img/cueva.jpeg)'
  },
  {
    name: "fight",
    "button text": ["Atacar", "Esquivar", "Ir a la Plaza del Pueblo"],
    "button functions": [attack, dodge, goTown],
    text: "Estás luchando contra un monstruo.",
    fondo: 'url(img/combate.jpeg)'
  },
  {
    name: "kill monster",
    "button text": ["Ir a la Plaza del Pueblo", "Buscar Tesoro", "Continuar Explorando"],
    "button functions": [goTown, searchTreasure, goCave],
    text: 'El monstruo grita "¡Ahhh!" mientras muere. Obtienes puntos de experiencia y encuentras oro.'
  },
  {
    name: "lose",
    "button text": ["¿REINICIAR?", "Ver Estadísticas", "¿REINICIAR?"],
    "button functions": [restart, showStats, restart],
    text: "Mueres. &#x2620; Tu aventura ha llegado a su fin."
  },
  { 
    name: "win", 
    "button text": ["¿REINICIAR?", "Ver Estadísticas", "Modo Infinito"],
    "button functions": [restart, showStats, infiniteMode],
    text: "¡Derrotaste al dragón! ¡GANASTE EL JUEGO! &#x1F389;",
    fondo: 'url(img/victoria.jpeg)'
  },
  {
    name: "easter egg",
    "button text": ["2", "8", "Ir a la Plaza del Pueblo"],
    "button functions": [pickTwo, pickEight, goTown],
    text: "Encuentras un juego secreto. Elige un número de arriba. Se elegirán aleatoriamente diez números entre 0 y 10. Si el número que elijas coincide con uno, ¡ganas!"
  },
  {
    name: "treasure",
    "button text": ["Tomar Oro", "Tomar Poción", "Ir a la Plaza del Pueblo"],
    "button functions": [takeGold, takePotion, goTown],
    text: "¡Encuentras un cofre del tesoro! ¿Qué eliges? (Solo puedes tomar una cosa)"
  }
];

// Sistema de logros
let achievements = {
  firstKill: false,
  dragonSlayer: false,
  treasureHunter: false,
  survivor: false
};

// Control de tesoros tomados
let treasureTaken = {
  gold: false,
  potion: false
};

// Inicializar botones
button1.onclick = goStore;
button2.onclick = goCave;
button3.onclick = fightDragon;

// Función update con rehabilitación de botones
function update(location) {
  monsterStats.style.display = "none";

  // Rehabilitar botones antes de actualizar
  button1.disabled = false;
  button2.disabled = false;
  button3.disabled = false;
  
  button1.innerText = location["button text"][0];
  button2.innerText = location["button text"][1];
  button3.innerText = location["button text"][2];
  button1.onclick = location["button functions"][0];
  button2.onclick = location["button functions"][1];
  button3.onclick = location["button functions"][2];
  text.innerHTML = location.text;
  
  if (location.fondo) {
    fondo.style.backgroundImage = location.fondo;
  }
  
  updatePlayerLevel();
}

// Sistema de niveles
function updatePlayerLevel() {
  const newLevel = Math.floor(xp / 10) + 1;
  if (newLevel > level) {
    level = newLevel;
    health += 10;
    text.innerHTML += `<br><span style="color: gold;">¡Subiste al nivel ${level}! +10 de salud.</span>`;
    healthText.innerText = health;
  }
}

function goTown() {
  update(locations[0]);
}

function goStore() {
  update(locations[1]);
}

function goCave() {
  update(locations[2]);
}

// Compra de salud
function buyHealth() {
  if (gold >= 10) {
    gold -= 10;
    health += 10;
    goldText.innerText = gold;
    healthText.innerText = health;
    text.innerText = "Compraste una poción de salud. Te sientes mejor.";
  } else {
    text.innerText = "No tienes suficiente oro para comprar salud.";
  }
}

// Sistema de compra de armas
function buyWeapon() {
  if (currentWeapon < weapons.length - 1) {
    if (gold >= 30) {
      gold -= 30;
      currentWeapon++;
      goldText.innerText = gold;
      let newWeapon = weapons[currentWeapon];
      text.innerText = `Ahora tienes ${newWeapon.name}. ${newWeapon.description}`;
      inventory.push(newWeapon.name);
      text.innerText += ` En tu inventario tienes: ${inventory.join(", ")}`;
    } else {
      text.innerText = "No tienes suficiente oro para comprar una arma.";
    }
  } else {
    text.innerText = "¡Ya tienes el arma más poderosa!";
    button2.innerText = "Vender arma por 15 de oro";
    button2.onclick = sellWeapon;
  }
}

// Venta de armas
function sellWeapon() {
  if (inventory.length > 1) {
    gold += 15;
    goldText.innerText = gold;
    let soldWeapon = inventory.shift();
    currentWeapon = Math.max(0, currentWeapon - 1);
    text.innerText = `Vendiste ${soldWeapon}.`;
    text.innerText += ` En tu inventario tienes: ${inventory.join(", ")}`;
  } else {
    text.innerText = "¡No vendas tu única arma!";
  }
}

// ACTUALIZADO: Funciones de combate con fondos específicos
function fightSlime() {
  fighting = 0;
  goFight();
}

function fightBeast() {
  fighting = 1;
  goFight();
}

function fightUndead() {
  fighting = 2;
  goFight();
}

function fightDragon() {
  fighting = 3;
  goFight();
}

// Inicialización de combate con fondo del monstruo
function goFight() {
  update(locations[3]);
  const monster = monsters[fighting];
  monsterHealth = monster.health;
  monsterStats.style.display = "block";
  monsterName.innerText = monster.name;
  monsterHealthText.innerText = monsterHealth;
  text.innerText = `¡Un ${monster.name} aparece! ${monster.description}`;
  
  // Cambiar fondo según el monstruo
  if (monster.background) {
    fondo.style.backgroundImage = monster.background;
  }
}

// Sistema de combate
function attack() {
  const monster = monsters[fighting];
  const weapon = weapons[currentWeapon];
  
  text.innerText = `El ${monster.name} ataca. `;
  text.innerText += `Lo atacas con tu ${weapon.name}. `;
  
  health -= getMonsterAttackValue(monster.level);
  
  if (isMonsterHit()) {
    const damage = weapon.power + Math.floor(Math.random() * xp) + 1;
    monsterHealth -= damage;
    text.innerText += `¡Infliges ${damage} puntos de daño!`;
  } else {
    text.innerText += "¡Fallaste!";
  }
  
  healthText.innerText = health;
  monsterHealthText.innerText = Math.max(0, monsterHealth);
  
  if (health <= 0) {
    lose();
  } else if (monsterHealth <= 0) {
    if (fighting === 3) {
      winGame();
    } else {
      defeatMonster();
    }
  }
  
  if (Math.random() <= 0.05 && inventory.length !== 1) {
    text.innerText += ` ¡Tu ${inventory.pop()} se rompe!`;
    currentWeapon = Math.max(0, currentWeapon - 1);
  }
}

function getMonsterAttackValue(level) {
  const hit = (level * 5) - (Math.floor(Math.random() * xp));
  return hit > 0 ? hit : 0;
}

function isMonsterHit() {
  return Math.random() > 0.2 || health < 20;
}

// Esquivar
function dodge() {
  const monster = monsters[fighting];
  if (Math.random() < 0.7) {
    text.innerText = `Esquivaste el ataque del ${monster.name}. ¡Bien hecho!`;
    if (Math.random() < 0.3) {
      const damage = Math.floor(weapons[currentWeapon].power * 0.3);
      monsterHealth -= damage;
      text.innerText += ` ¡Contraatacaste por ${damage} puntos de daño!`;
      monsterHealthText.innerText = Math.max(0, monsterHealth);
      
      if (monsterHealth <= 0) {
        if (fighting === 3) {
          winGame();
        } else {
          defeatMonster();
        }
      }
    }
  } else {
    health -= getMonsterAttackValue(monsters[fighting].level);
    text.innerText = `No pudiste esquivar a tiempo. El ${monster.name} te golpea.`;
    healthText.innerText = health;
    
    if (health <= 0) {
      lose();
    }
  }
}

// Derrota de monstruo con recompensas balanceadas
function defeatMonster() {
  const monster = monsters[fighting];
  const goldEarned = monster.goldReward || Math.floor(monster.level * 6.7);
  const xpEarned = monster.xpReward || monster.level;
  
  gold += goldEarned;
  xp += xpEarned;
  goldText.innerText = gold;
  xpText.innerText = xp;
  
  if (!achievements.firstKill) {
    achievements.firstKill = true;
    text.innerHTML = `¡Primer asesinato! Desbloqueaste un logro.`;
  }
  
  update(locations[4]);
}

function lose() {
  update(locations[5]);
}

function winGame() {
  achievements.dragonSlayer = true;
  update(locations[6]);
}

// Reinicio
function restart() {
  xp = 0;
  health = 100;
  gold = 50;
  currentWeapon = 0;
  level = 1;
  inventory = ["Palo"];
  treasureTaken.gold = false;
  treasureTaken.potion = false;
  
  goldText.innerText = gold;
  healthText.innerText = health;
  xpText.innerText = xp;
  
  document.querySelector('#button1').disabled = false;
  document.querySelector('#button2').disabled = false;
  
  goTown();
}

function easterEgg() {
  update(locations[7]);
}

function pickTwo() {
  pick(2);
}

function pickEight() {
  pick(8);
}

// Mini-juego
function pick(guess) {
  const numbers = [];
  while (numbers.length < 10) {
    numbers.push(Math.floor(Math.random() * 11));
  }
  
  text.innerText = `Escogiste ${guess}. Aquí están los números aleatorios:\n`;
  text.innerText += numbers.join(" - ") + "\n\n";
  
  if (numbers.includes(guess)) {
    text.innerText += "¡Correcto! ¡Ganaste 20 de oro!";
    gold += 20;
    goldText.innerText = gold;
  } else {
    text.innerText += "Incorrecto. Perdiste 10 de salud.";
    health -= 10;
    healthText.innerText = health;
    if (health <= 0) {
      lose();
    }
  }
}

// Búsqueda de tesoro
function searchTreasure() {
  treasureTaken.gold = false;
  treasureTaken.potion = false;
  update(locations[8]);
  achievements.treasureHunter = true;
  updateTreasureButtons();
}

// Actualizar botones de tesoro
function updateTreasureButtons() {
  const button1Elem = document.querySelector('#button1');
  const button2Elem = document.querySelector('#button2');
  
  if (treasureTaken.gold) {
    button1Elem.innerText = "Ya tomaste (Oro)";
    button1Elem.disabled = true;
    button1Elem.onclick = () => {
      text.innerText = "Ya tomaste el oro de este cofre. Solo puedes elegir una recompensa por cofre.";
    };
  } else {
    button1Elem.disabled = false;
  }
  
  if (treasureTaken.potion) {
    button2Elem.innerText = "Ya tomaste (Poción)";
    button2Elem.disabled = true;
    button2Elem.onclick = () => {
      text.innerText = "Ya tomaste la poción de este cofre. Solo puedes elegir una recompensa por cofre.";
    };
  } else {
    button2Elem.disabled = false;
  }
}

// ACTUALIZADO: Recompensas de tesoro balanceadas
function takeGold() {
  if (treasureTaken.gold) {
    text.innerText = "Ya tomaste el oro de este cofre. No puedes tomar más.";
    return;
  }
  
  const goldFound = Math.floor(Math.random() * 20) + 10;
  gold += goldFound;
  goldText.innerText = gold;
  treasureTaken.gold = true;
  text.innerText = `¡Encontraste ${goldFound} monedas de oro! El cofre se cierra automáticamente.`;
  updateTreasureButtons();
}

function takePotion() {
  if (treasureTaken.potion) {
    text.innerText = "Ya tomaste la poción de este cofre. No puedes tomar más.";
    return;
  }
  
  const healthGained = Math.floor(Math.random() * 15) + 10;
  health += healthGained;
  healthText.innerText = health;
  treasureTaken.potion = true;
  text.innerText = `¡Bebiste una poción y recuperaste ${healthGained} puntos de salud! El cofre se cierra automáticamente.`;
  updateTreasureButtons();
}

// Mostrar estadísticas
function showStats() {
  let stats = `
    === ESTADÍSTICAS ===
    Nivel: ${level}
    Experiencia: ${xp}
    Oro total ganado: ${gold}
    Arma actual: ${weapons[currentWeapon].name}
    
    === LOGROS ===
    ${achievements.firstKill ? '✅' : '❌'} Primer asesinato
    ${achievements.dragonSlayer ? '✅' : '❌'} Matadragones
    ${achievements.treasureHunter ? '✅' : '❌'} Cazatesoros
  `;
  
  text.innerHTML = stats.replace(/\n/g, '<br>');
}

// Modo infinito
function infiniteMode() {
  const randomLevel = Math.floor(Math.random() * 10) + level;
  const infiniteMonster = {
    name: `Bestia Nivel ${randomLevel}`,
    level: randomLevel,
    health: randomLevel * 15,
    maxHealth: randomLevel * 15,
    description: "Una criatura de poder desconocido",
    goldReward: randomLevel * 5,
    xpReward: randomLevel * 2,
    background: 'url(img/combate.jpeg)'
  };
  
  monsters.push(infiniteMonster);
  fighting = monsters.length - 1;
  goFight();
}

// Inicialización
function initGame() {
  updatePlayerLevel();
  text.innerHTML += "<br><em>¡Bienvenido aventurero! Tu destino te espera.</em>";
}

window.onload = initGame;