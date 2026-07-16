document.body.style.margin = "0";

let container = document.createElement("div");

container.style.width = "100vw";
container.style.height = "100vh";
container.style.display = "grid";
container.style.gridTemplateColumns = "repeat(4, 1fr)";
container.style.gridTemplateRows = "repeat(3, 1fr)";
container.style.gap = "20px";
container.style.padding = "20px";
container.style.backgroundColor = "rgb(97, 40, 219)";
container.style.boxSizing = "border-box";

function createBox(color) {
    let div = document.createElement("div");
    div.style.backgroundColor = color;
    div.style.borderRadius = "8px";
    return div;
}

let div1 = createBox("green");
div1.style.gridRow = "1 / 4";

let div2 = createBox("green");
div2.style.gridColumn = "2 / 4";

let div3 = createBox("red");
div3.style.gridColumn = "4 / 5";

let div4 = createBox("orange");

let div5 = createBox("red");

let div6 = createBox("green");
div6.style.gridRow = "2 / 4";
div6.style.gridColumn = "4 / 5";

let div7 = createBox("red");

let div8 = createBox("orange");

container.appendChild(div1);
container.appendChild(div2);
container.appendChild(div3);
container.appendChild(div4);
container.appendChild(div5);
container.appendChild(div6);
container.appendChild(div7);
container.appendChild(div8);

document.body.appendChild(container);