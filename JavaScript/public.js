const params = new URLSearchParams(window.location.search);

const id = params.get("id");

const assets = JSON.parse(localStorage.getItem("assets")) || [];

const asset = assets.find(a => a.id == id);

if(!asset){

document.body.innerHTML="<h1>Asset Not Found</h1>";

}

else{

document.getElementById("assetName").innerText=asset.name;

document.getElementById("assetCode").innerText=asset.code;

document.getElementById("assetCategory").innerText=asset.category;

document.getElementById("assetLocation").innerText=asset.location;

document.getElementById("assetTech").innerText=asset.technician;

document.getElementById("lastService").innerText=asset.lastService;

document.getElementById("nextService").innerText=asset.nextService;

document.getElementById("assetStatus").innerHTML=

`<span class="status">${asset.status}</span>`;

}