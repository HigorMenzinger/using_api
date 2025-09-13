const listElement = document.getElementById("app");
let recipes = [];

function nutriApp() {
  fetch("https://sujeitoprogramador.com/rn-api/?api=posts")
    .then((r) => r.json())
    .then((json) => {
      recipes = json;

      recipes.map((item) => {
        const liElement = document.createElement("li")
        const titleElement = document.createElement("strong")
        const imgElement = document.createElement("img")
        const descrElement = document.createElement("p")


        const titleText = document.createTextNode(item.titulo)
        titleElement.appendChild(titleText)
        liElement.appendChild(titleElement)

        imgElement.src = item.capa
        liElement.appendChild(imgElement)

        const descrText = document.createTextNode(item.subtitulo)
        descrElement.appendChild(descrText)
        liElement.appendChild(descrElement)


        listElement.appendChild(liElement)
      });
    })
    .catch(() => console.log("error"));
}

nutriApp();
