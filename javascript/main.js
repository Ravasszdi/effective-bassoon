const  FARKAS = "kepek/farkas.png";
const  KAPOSZTA = "kepek/kaposzta.png";
const  KECSKE = "kepek/kecske2.png";

const BALLISTA = [FARKAS,KECSKE,KAPOSZTA];
const CSONAKLISTA = [];
const JOBBLISTA = [];

const BALPART = document.querySelector("#bal p");
const JOBBPART = document.querySelector("#jobb p");
const CSONAK = document.getElementById("csonak");


function megjelenites(lista=[],szuloElem,hej){
    let innerText = "";
    for(let i = 0; i < lista.length; i++){
        innerText += `<img src="${lista[i]}" alt="${hej}|${i}">`;
    }
    szuloElem.innerHTML = innerText;
}


megjelenites(BALLISTA,BALPART,"b");
megjelenites(JOBBLISTA,JOBBPART,"j");
megjelenites(CSONAKLISTA,CSONAK,"c");
esemenyKezelo(document.querySelectorAll("img"));


function esemenyKezelo(listaElem=[]){
    for(let i = 0; i < listaElem.length; i++){
        listaElem[i].addEventListener("click",function (event) {
          let hej = event.target.id.split("|")[0];
          let index = event.target.id.split("|")[1];
          switch(hej) {
              case "b":
                  CSONAKLISTA.push(BALLISTA[index]);
                  BALLISTA.splice(index,1);
                  break;
              case "j":
                  CSONAKLISTA.push(JOBBLISTA[index]);
                  JOBBLISTA.splice(index,1);
                  break;

          }
        })
    }
}
