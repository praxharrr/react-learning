// attributes={
//     className: "element1",
//     id: "firstElement",
//     style: {
//         fontSize: "50px",
//         backgroundColor: "orange",
//         color: "white"
//     }
// }
// element={
//     tag: "h1",
//     textContent: "hello coders army",
//     className: "element2",
//     id: "secondElement",
//     style: {
//         fontSize: "20px",
//         backgroundColor: "orange",
//         color: "white"
//     }
// }

//so what happened here is that we have created an object called attributes and element and we have assigned the values to it and then we have used the values in the createElement function to create an element in the html file and then we have connected it to the root element in the html file using append method.

//textContent is used as children in the createElement function
//tag is used as h1 in the createElement function
//attributes is used as className and id in the createElement function



//Creat a H1 element with javascript 

// const element1 = document.createElement("h1");
// element1.textContent = "Hello Coders Armyy";
// element1.className = "element1";
// element1.id = "firstElement";
//element1.style.fontSize = "50px";
//element1.style.backgroundColor = "orange";
//element1.style.color = "white";

// const element2 = document.createElement("h2");
// element2.textContent = "Strike is launched";
// element2.className = "element2";
// element2.id = "secondElement";
//element2.style.fontSize = "20px";
//element2.style.backgroundColor = "pink";
//element2.style.color = "blue";

//NOW WE WILL START WITH REACT 
//const react is an object which have a method called createElement which is used to create an element in the html file and then we will use this method to create an element in the html file and then we will connect it to the root element in the html file using append method.

//These are custom react that we have by ourselves
//we are using it to create an element in the html file
//then we will connect it to the root element in the html file using append method
//This is how react works internally when we use react to create an element in the html file
//then we connect it to the root element in the html file using append method.

// const React ={
//     createElement: function(tag, attributes, children){

//     const element = document.createElement(tag);
//     element.textContent = children;

//     for(const key in attributes){
//         if(key === "style"){
//             Object.assign(element.style, attributes.style);
//         }
//         else{
//             element[key] = attributes[key];
//         }
//     }
//     return element;
//  }
// };

// const ReactDOM = {
//     render: function(child,parent){
//         parent.append(child);
//     }
// }

//now i will add React.createElement in below line that will create an element in the html file and then we will connect it to the root element in the html file using append method.
// const element1 = React.createElement("h1",{className: "element1", id: "firstElement",style:{fontSize: "50px", backgroundColor: "orange", color: "white"}}, "hello coders army");
// const element2 = React.createElement("h2",{className: "element2", id: "secondElement",style:{fontSize: "20px", backgroundColor: "pink", color: "blue"}}, "Strike is launched");
//here from line 49 to 63 we are using for in loop to iterate through the attributes object and we are assigning the values of the attributes to the element using the key and value pair.
//key pair means that we are using the key to access the value of the attribute and then we are assigning it to the element using the key as well.
//for example if we have an attribute called className and its value is element1 then we are using the key className to access the value element1 and then we are assigning it to the element using the key className as well.


//connect the element to the root element in the html file


// const root =document.getElementById("root");
//first we were doing it javascript now we will use react for it so these two lines will be commented 
// root.append(element1);
// root.append(element2); 

// now we will use REACT DOM to connect elements to the root element in the file 
// ReactDOM.render(element1,root);
// ReactDOM.render(element2,root);


//append in js means to connect the element to the root element in the html file or it makes it as its child element


//the funtion that is created here is a reusable function that can be used to create any element in the html file by passing the tag, attributes and children as parameters. This function can be used to create any element in the html file by just calling the function and passing the required parameters.

//REACT DOM 
//ReactDOM is a library that is used to connect the react element to the root element in the html file.
//  It has a method called render which is used to render the react element in the html file.
//  It takes two parameters, first is the react element and second is the root element in the html file where we want to render the react element.









const element1 = React.createElement("h1",{className: "element1", id: "firstElement",style:{fontSize: "50px", backgroundColor: "orange", color: "white"}}, "hello coders army");
const element2 = React.createElement("h2",{className: "element2", id: "secondElement",style:{fontSize: "20px", backgroundColor: "pink", color: "blue"}}, "Strike is launched");


const root =document.getElementById("root");
ReactDOM.render(element1,root);
//ReactDOM.render(element2,root);
