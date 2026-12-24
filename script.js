document.getElementById("multiplayer").addEventListener("click", function () {
  window.location.href = "serverliste.html";
});
function zeigeHinweis(nachricht) {
  document.getElementById("text_singleplayer").textContent = nachricht;
  document.getElementById("hinweis_div").classList.remove("versteckt")}
function verbirgHinweis() {
  document.getElementById("hinweis_div").classList.add("versteckt")}

document.getElementById("singleplayer").addEventListener("click", function () {zeigeHinweis("mmokay, du willst wohl allein spielen, dann geh doch pff")});
document.getElementById("exit_text_singleplayer").addEventListener("click", function () {verbirgHinweis("mmokay, du willst wohl allein spielen, dann geh doch pff")})

document.getElementById("mods").addEventListener("click", function () {zeigeHinweis("chill out, wahrscheinlich gibts hier mods oder? merkste selber")});

document.getElementById("quitgame").addEventListener("click", function () {zeigeHinweis("bitte einmal alt+F4 drücken")});

document.getElementById("options").addEventListener("click", function () {zeigeHinweis("wieso brauchst du optionen, wenn du mich hast :(")});
