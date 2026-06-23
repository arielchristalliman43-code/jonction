
let GameManager={
    setGameStart:function(classType){
        this.resetPlayer(classType);
        this.setPreFight();
    },
    resetPlayer:function(classType){
        switch (classType){
            case "warrior":
                Player= new Player(classType,200,0,200,100,50);
                break;
             case "rogue":
                Player= new Player(classType,100,0,100,150,200);
                break;
             case "mage":
                Player= new Player(classType,50,0,50,200,50);
                break;
            case "hunter":
                Player= new Player(classType, 200,0,50,200,100);
                break;
        }
        let getInterface=document.querySelector(".interface");
        getInterface.innerHTML='<img src="img/avatar_players/'+classType.toLowerCase()+'.png" class="img_avatar"> <div>  <h3>'+classType+'</h3><p class="health-player">health:'+Player.health+'</p>Mana:'+Player.mana+'</p> <p> Strength:'+Player.strength+'</p> <p> Agility'+Player.agility+'</p> <p> Speed:'+Player.speed+'</p></div>';
    },
    setPreFight:function(){
        getHeader=document.querySelector(".header");
        getAction=document.querySelector(".action");
        getArena=document.querySelector(".arena");

        getHeader.innerHTML='<p>Tasks:find a enemy!</p>';
        getAction.innerHTML='<a href="#" class="btn_prefight" onclick="GameManager.setFight()">search for an enemy</a>';
        getArena.style.visibility='visible';
    },
    setFight:function(){
        getHeader=document.querySelector(".header");
        getAction=document.querySelector(".action");
        getEnemy=document.querySelector(".enemy");
        //creer un enemy
        let enemy00= new Enemy("globin",100,0,50,100,100);
        let enemy01= new Enemy("Troll",200,0,150,80,150);

        let chooseRandomEnemy=Math.floor(Math.random()*2);
        console.log(chooseRandomEnemy);
        switch (chooseRandomEnemy){
            case 0:
                Enemy=enemy00;
            break;
            case 1:
                Enemy=enemy01;
            break;
        }       
        getHeader.innerHTML='<p>choose your mouvement </p>';
         getAction.innerHTML='<a href="#" class="btn_prefight" onclick="PlayerMoves.calcAttack()">Attack</a>';
        getEnemy.innerHTML='<img src="img/avatar_enemy/'+Enemy.enemyType.toLowerCase()+'.png" class="img_avatar"> <div>  <h3>'+Enemy.enemyType+'</h3><p class="health-enemy">health:'+Enemy.health+'</p>Mana:'+Enemy.mana+'</p> <p> Strength:'+Enemy.strength+'</p> <p> Agility'+Player.agility+'</p> <p> Speed:'+Enemy.speed+'</p></div>'
    }
}