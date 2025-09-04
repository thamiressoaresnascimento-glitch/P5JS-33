function setup() {
  createCanvas(400, 400);
}

let xJogador1=0
let xJogador2=0


function draw(){
  ativaJogo()
  desenhaJogadores()
  desenhaLinhaDeChegada()
  verificarVencedor()
}
function ativaJogo(){
  if(focused == true) {
    background(220);
  } else {
    background("#52728A");
  }
}
 function desenhaJogadores() {
    textSize(40)
  text("🥺",xJogador1, 100)
  text("🖋",xJogador2, 200)  
  }
  
function  desenhaLinhaDeChegada(){
    fill("white")
    rect(350, 0, 10, 400)
    fill("black")
   for (let yAtual = 0; yAtual< 400; yAtual +=20) {
    rect(350, yAtual, 10, 10)
   }

  }
 
  


  
  rect(350, 0, 10, 400)
  xJogador1 = xJogador1+random(5);
  xJogador2 = xJogador2+random(5);
  if (xJogador1 >350); {
    text("Jogador 1 venceu!", 50, 200)
    noloop();
  }
  if (xJogador2 >350){
    text("jogador 2 venveu!", 50, 200)
  noLoop();
  }
}
function keyReleased(){
  if (key =="a"){
    xJogador1 += random(20);
  }
  
  if (key =="s") {
    xJogador2 += random(20);
  }
  
}

 {
   
   xJogador1 = xJogador1 + random(5);
   xJogador2 = xJogador2 + random(5);
 }
  
  
  
}