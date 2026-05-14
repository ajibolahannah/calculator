const ant = document.getElementById("input")
function button(all) {
    ant.value += all
}
function clra() {
    ant.value =""
}
function delet() {
    ant.value = ant.value.toString().slice(0,-1)

    
}
function ww() {
    ant.value = eval(ant.value)
}

 
