//Константы объектов
const newElement=document.createElement("p");
newElement.textContent = "How are you?";
const container=document.getElementById("container");
const button =document.createElement("button");
button.textContent = "Okay!";


//Добавление в контейнер
container.appendChild(newElement);
container.appendChild(button);


//Кнопка
button.addEventListener("click", function() {
    alert("Very good!");
});