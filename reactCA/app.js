function createElement(tag,attributes,children){

}
//textContent is used as children in the createElement function
//tag is used as h1 in the createElement function
//attributes is used as className and id in the createElement function



//Creat a H1 element with javascript 

const element1 = document.createElement("h1");
element1.textContent = "Hello Coders Armyy";
element1.className = "element1";
element1.id = "firstElement";
//element1.style.fontSize = "50px";
//element1.style.backgroundColor = "orange";
//element1.style.color = "white";

const element2 = document.createElement("h2");
element2.textContent = "Strike is launched";
element2.className = "element2";
element2.id = "secondElement";
//element2.style.fontSize = "20px";
//element2.style.backgroundColor = "pink";
//element2.style.color = "blue";




//connect the element to the root element in the html file
const root =document.getElementById("root");
root.append(element1);
root.append(element2);
//append in js means to connect the element to the root element in the html file or it makes it as its child element


