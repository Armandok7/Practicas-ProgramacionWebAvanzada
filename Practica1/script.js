function pintar(){
 let color = prompt("Introduce un color");

 switch(color){
    case "rojo":
        document.body.style.backgroundColor = "red";
        break;
    case "verde":
        document.body.style.backgroundColor = "green";
        break;
    case "azul":
        document.body.style.backgroundColor = "blue";
        break;
    default:
        alert("color no disponible")
 }
}