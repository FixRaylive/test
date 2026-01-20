const newElement=document.createElement("p");
newElement.textContent = "How are you?";
const container=document.getElementById("container");
container.appendChild(newElement);
const list = document.getElementById("listM");
for(let i=1; i<=3; i++) {
    const listItem = document.createElement("li");
    listItem.textContent=`•${i}`;
    list.appendChild(listItem);
}