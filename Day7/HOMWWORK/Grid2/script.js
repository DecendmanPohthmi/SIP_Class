document.body.style.margin = "0";

let container = document.createElement("div");

container.style.width = "100vw";
container.style.height = "100vh";
container.style.display = "grid";
container.style.gridTemplateColumns = "repeat(7, 1fr)";
container.style.gridTemplateRows = "repeat(6, 1fr)";
container.style.gap = "10px";
container.style.padding = "10px";
container.style.boxSizing = "border-box";

function createBox(text, color) {
    let div = document.createElement("div");

    div.innerText = text;
    div.style.border = "2px solid black";
    div.style.borderRadius = "20px";
    div.style.display = "flex";
    div.style.justifyContent = "center";
    div.style.alignItems = "center";
    div.style.backgroundColor = color;
    div.style.fontSize = "30px";
    div.style.fontWeight = "bold";

    return div;
}

let div1 = createBox("1", "blue");
div1.style.gridColumn = "1 / 8";
div1.style.gridRow = "1 / 2";

let div2 = createBox("2", "green");
div2.style.gridColumn = "1 / 2";
div2.style.gridRow = "2 / 6";

let div3 = createBox("3", "pink");
div3.style.gridColumn = "2 / 5";
div3.style.gridRow = "2 / 4";

let div4 = createBox("4", "red");
div4.style.gridColumn = "5 / 8";
div4.style.gridRow = "2 / 4";

let div5 = createBox("5", "green");
div5.style.gridColumn = "2 / 8";
div5.style.gridRow = "4 / 6";

let div6 = createBox("6", "blue");
div6.style.gridColumn = "1 / 8";
div6.style.gridRow = "6 / 7";

container.append(div1, div2, div3, div4, div5, div6);

document.body.appendChild(container);