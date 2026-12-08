const valoareInput = document.getElementById("valoare");
const trimiteButton = document.getElementById("trimite");
const lista = document.getElementById("lista");

let activitati = JSON.parse(localStorage.getItem("activitati"))  || [];

function introducereElement(){
  const text = valoareInput.value;
    if(text === ""){
        alert("Te rog sa introduci ceva");
        return;
    }

    activitati.push(text);

    localStorage.setItem("activitati", JSON.stringify(activitati));

}

function afisareElement(){

    const element = document.createElement("li");

    const editButon = document.createElement("button");
    editButon.textContent = "Editeaza-ma";

    const paragraf = document.createElement("p");
    paragraf.textContent = text;

    const stergeButon = document.createElement("button");
    stergeButon.textContent = "Sterge-ma";

    stergeButon.addEventListener("click", function() {
        element.remove();
    })

    editButon.addEventListener("click", function()  {
        let textNou = prompt("Introdu o valoare noua");
        paragraf.textContent = textNou;
    })

    element.appendChild(paragraf);
    element.appendChild(editButon);
    element.appendChild(stergeButon);
    
    lista.appendChild(element);

    valoareInput.value = "";
}

trimiteButton.addEventListener("click", adaugareElement);



