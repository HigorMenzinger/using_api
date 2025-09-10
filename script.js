const listElement = document.getElementById("#app");

let recipes = [];

function nutriApp() {
  fetch("https://sujeitoprogramador.com/rn-api/?api=posts").then((r) =>
    r.json()
  ).then(json => {
    recipes = json

    recipes.map(item =>{
        console.log(item.titulo)
    })




}).catch(()=> {
    console.log("Algo deu errado");
    
})

  
}


nutriApp()