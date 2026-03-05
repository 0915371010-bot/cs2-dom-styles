console.log("Script started");

function changeStyle() {
    console.log("Click");
    
    let p = document.getElementById("text");
    p.innerText = "The text has been changed";

    p.style.color = "lightgreen";
    p.style.fontSize = " 40px";
    p.style.border = "4px soild red";
}

function resetStyle() {
    console.log("click");
    let reset = document.getElementById("resetStyle");
    reset.innerText = "It has been reset!"

}
