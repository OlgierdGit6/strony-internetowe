"use strict";

let stickers = ["ognistus żabus🐸🔥", "jaszczurkasus smokasus🦎","smokulus Ululus🐉","rybus Niebiezkus🐟🎏","smokos galaktos🐲🌌","Dinozaurus Gigantus🦖🥠","Kicios Zniszczenios🐈","Kurczakos Mocarzo🐤"," Waleczny Jeż🦔🥊","Szczur Mistrzusz🐀🧀","Orangutanus Tytanus🦧","Ufulungus Dziwolungus👽","Małpus Bananus🍌🐒"];

function getRandomSticker() {
    let randomindex = Math.floor(Math.random() * stickers.length);
    return stickers[randomindex];
}

let counter = 0;
let table = document.getElementById("album");

function addToAlbum() {
    let sticker = getRandomSticker();
    let ranga = losujRangeNaklejki();
    counter++;
    let row = table.insertRow();
    row.insertCell().textContent = counter;
    row.insertCell().textContent = sticker;
    row.insertCell().textContent = ranga;
    row.classList.add(ranga);

}

let addButton = document.getElementById("draw-btn");
addButton.addEventListener("click", addToAlbum);

function losujRangeNaklejki() {
    let los = Math.floor(Math.random() * 121) + 1;

    if (los <= 1) {
        return "Ultra";
    }
    if (los <= 6) {
        return "Legendarna";
    }
    if (los <= 16) {
        return "Myticzna";
    }
    if (los <= 41) {
        return "Epicka";
    }
    if (los <= 71) {
        return "Rzadka";
    }

    return "Zwykła";
}