const difficulty = document.getElementById("difficulty")
const saveButton = document.getElementById("save-btn")

saveButton.addEventListener("click", function (){
    localStorage.setItem("speed", difficulty.value);

    alert("settings saved");
});