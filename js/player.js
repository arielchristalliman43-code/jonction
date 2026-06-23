let Player = function(ClassType, health, mana, strength, agility, speed) {
    // type du joueur
    this.ClassType = ClassType;
    this.health = health;
    this.mana = mana;
    this.strength = strength;
    this.agility = agility;
    this.speed = speed;
}

let PlayerMoves = {
    calcAttack: function() {
        // qui attaque en premier ?
        let getPlayerSpeed = Player.speed;
        let getEnemySpeed = Enemy.speed;

        // On lance les fonctions d'attaque créées en dessous
        if (getPlayerSpeed >= getEnemySpeed) {
            playerAttack();
        } else {
            enemyAttack();
        }

        // --- FONCTION ATTAQUE DU JOUEUR ---
        function playerAttack() {
            let calcBaseDamage;
            if (Player.mana > 0) {
                calcBaseDamage = Player.strength * Player.mana / 1000;
            } else {
                calcBaseDamage = Player.strength * Player.agility / 1000;
            }

            let offsetDamage = Math.floor(Math.random() * Math.floor(10));
            let calcOutputDamage = calcBaseDamage + offsetDamage;

            // nombre de coup
            let numberOfHits = Math.floor(Math.random() * Math.floor(Player.agility / 10) / 2) + 1;
            let attackValues = [calcOutputDamage, numberOfHits];
            
            // Calcul des dégâts totaux infligés à l'ennemi
            let totalDamage = attackValues[0] * attackValues[1];
            Enemy.health = Enemy.health - totalDamage;

            alert("vous avez frappé " + attackValues[0] + " degat " + attackValues[1] + " temps");

            let getEnemyHealth = document.querySelector(".health-enemy");
            
            if (Enemy.health <= 0) {
                alert("vous avez gagné veuillez actualiser le navigateur");
                getEnemyHealth.innerHTML = 'health: 0';
            } else {
                getEnemyHealth.innerHTML = 'health: ' + Enemy.health;
                // Si l'ennemi survit et qu'il n'a pas encore attaqué, il réplique
                if (getPlayerSpeed > getEnemySpeed) {
                    enemyAttack();
                }
            }
        }

        // --- FONCTION ATTAQUE DE L'ENNEMI ---
        function enemyAttack() {
            let calcBaseDamage;
            if (Enemy.mana > 0) {
                calcBaseDamage = Enemy.strength * Enemy.mana / 1000;
            } else {
                calcBaseDamage = Enemy.strength * Enemy.agility / 1000;
            }

            let offsetDamage = Math.floor(Math.random() * Math.floor(10));
            let calcOutputDamage = calcBaseDamage + offsetDamage;

            // nombre de coup
            let numberOfHits = Math.floor(Math.random() * Math.floor(Enemy.agility / 10) / 2) + 1;
            let attackValues = [calcOutputDamage, numberOfHits];
            
            // Calcul des dégâts totaux infligés au joueur
            let totalDamage = attackValues[0] * attackValues[1];
            Player.health = Player.health - totalDamage;

            alert("L'ennemi vous a frappé " + attackValues[0] + " degat " + attackValues[1] + " temps");

            let getPlayerHealth = document.querySelector(".health-player");

            if (Player.health <= 0) {
                alert("vous avez perdu veuillez actualiser le navigateur");
                getPlayerHealth.innerHTML = 'health: 0';
            } else {
                getPlayerHealth.innerHTML = 'health: ' + Player.health;
                // Si le joueur survit et que l'ennemi avait attaqué en premier, le joueur réplique
                if (getEnemySpeed > getPlayerSpeed) {
                    playerAttack();
                }
            }
        }
    }
}