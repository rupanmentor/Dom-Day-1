//Step 1: Creating a html Element
//syntax : let/const variablename = document.createElement("Elementname/htmltag")
//Step 2: Adding the content (innerHTML & innerText)
// syntax: variablename.innerHTML / innerText = "Content"
//Step 3: Attribute (SetAttribute / GetAttribute)
// syntax: varibalename.setAttribute("attributename","attributevalue") 
//example : heading.setAttribute("id","head")
//example : heading.setAttribute("class","head")
//heading.classlist.add("text-center","text-2xl")
//heading.classlist.remove("text-center")
//Step 4:- Appending the element to html document (append & appendchild)
//syntax: document.body.append(variablename)
//syntax: variablename.appendchild(variablename)



//Example 1 Creating Single Element:- 
/*
const heading = document.createElement("h1");
heading.innerHTML ="<i>DOM Manipulation</i>";
document.body.appendChild(heading)
*/

//Example 2: Multiple elements
/*
const heading = document.createElement("h1");
const division = document.createElement("div");
const paragraph = document.createElement("p");
const breakTag = document.createElement("br");

heading.innerHTML = "<i>Hi, Hello How Are You </i>";
paragraph.innerText = "Iam Fine"

division.setAttribute("id","main");
paragraph.setAttribute("style","color:aqua;font-size:3rem");
heading.classList.add("text-center","text-purple-700","text-3xl")

division.append(heading,breakTag,paragraph);
document.body.appendChild(division);
*/

//session task
/*
const heading = document.createElement("h1");
const heading1 = document.createElement("h1");
const header = document.createElement("header");
const navigation = document.createElement("nav");
const order = document.createElement("ul");
const list1 = document.createElement("li");
const list2 = document.createElement("li");
const list3 = document.createElement("li");
const main = document.createElement("main");
const section = document.createElement("section");

heading.innerHTML = "<i>Creating Multiple Elements Session Task </i>";
heading1.innerHTML = "<i>Above all are created Dynamically</i>"
list1.innerHTML = "About";
list2.innerHTML = "Pricing";
list3.innerHTML = "Contact";

heading.classList.add("text-center","text-3xl","text-red-700")
heading1.classList.add("text-center","text-3xl","text-red-700")
order.classList.add("flex", "justify-center","space-evenly", "gap-8")
list1.classList.add("list-none","text-black","cursor-pointer")
list2.classList.add("list-none","text-black","cursor-pointer")
list3.classList.add("list-none","text-black","cursor-pointer")

order.append(list1,list2,list3);
navigation.appendChild(order)
header.appendChild(navigation)
section.appendChild(heading1)
main.appendChild(section)
document.body.append(heading,header,main)
*/

//creating multiple elements dynamically
/*
function dynamic (tagname,content,attrname,attrvalue){
    const ele = document.createElement(tagname);
    ele.innerHTML = content;
    ele.setAttribute(attrname,attrvalue);
    return ele;
}

const heading = dynamic("h1","Dynamic Creation");

document.body.append(heading);
*/
/*
//Get Element By Id :-
const res = document.getElementById("head")
console.log(res);

//Get Element By classname :-
const res = document.getElementsByClassName("container")
console.log(res);

//Get Element By Tagname :-
const res = document.getElementsByTagName("div")
console.log(res);

//Get Element By QuerySelector :-
const res = document.querySelector("div")
console.log(res);
*/
//Get Element By QuerySelector :-
const res = document.querySelectorAll("#head")
console.log(res);