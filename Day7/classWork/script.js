document.body.style.backgroundColor = "lightblue";

let header = document.createElement("div");
let sidebar = document.createElement("div");
let content1 = document.createElement("div");
let content2 = document.createElement("div");
let footer = document.createElement("div");

header.style.width = "300px";
header.style.height = "80px";
header.style.backgroundColor = "white";

sidebar.style.width = "150px";
sidebar.style.height = "300px";
sidebar.style.backgroundColor = "skyblue";

content1.style.width = "250px";
content1.style.height = "150px";
content1.style.backgroundColor = "orange";

content2.style.width = "250px";
content2.style.height = "150px";
content2.style.backgroundColor = "green";

footer.style.width = "300px";
footer.style.height = "80px";
footer.style.backgroundColor = "purple";

document.body.appendChild(header);
document.body.appendChild(sidebar);
document.body.appendChild(content1);
document.body.appendChild(content2);
document.body.appendChild(footer);