"use strict";
// Create a new heading
let h3 = document.createElement("h3");
h3.innerHTML = `<h2>This is an example of manipulating the HTML DOM!</h2>
    <p>This is an <i>HTML</i> paragraph</p>`;
const appElement = document.getElementById("app");
appElement.appendChild(h3);
