/* ==========================================
        REPORT ISSUE MODULE
========================================== */

const issueForm = document.getElementById("issueForm");
const aiBtn = document.getElementById("aiBtn");
const aiSuggestion = document.getElementById("aiSuggestion");
const aiResult = document.getElementById("aiResult");

// ---------- AI Suggestion ----------

aiBtn.addEventListener("click", () => {

    const description = document.getElementById("description").value.trim();

    if(description === ""){

        alert("Please enter issue description first.");

        return;

    }

    let suggestion = "";

    const text = description.toLowerCase();

    if(text.includes("hdmi")){

        suggestion = `
        <b>Title:</b> HDMI Connection Failure <br>
        <b>Category:</b> Hardware <br>
        <b>Priority:</b> High <br>
        <b>Possible Cause:</b> Loose or damaged HDMI cable. <br>
        <b>Initial Check:</b> Reconnect cable and test another HDMI port.
        `;

    }

    else if(text.includes("water") || text.includes("leak")){

        suggestion = `
        <b>Title:</b> Water Leakage Detected <br>
        <b>Category:</b> Mechanical <br>
        <b>Priority:</b> Critical <br>
        <b>Possible Cause:</b> Drain blockage or pipe leakage. <br>
        <b>Initial Check:</b> Turn off equipment and inspect leakage.
        `;

    }

    else if(text.includes("noise")){

        suggestion = `
        <b>Title:</b> Unusual Mechanical Noise <br>
        <b>Category:</b> Mechanical <br>
        <b>Priority:</b> Medium <br>
        <b>Possible Cause:</b> Loose internal components. <br>
        <b>Initial Check:</b> Inspect fan, motor or moving parts.
        `;

    }

    else{

        suggestion = `
        <b>Title:</b> General Equipment Issue <br>
        <b>Category:</b> General Maintenance <br>
        <b>Priority:</b> Medium <br>
        <b>Recommendation:</b> Technician inspection recommended.
        `;

    }

    aiSuggestion.style.display = "block";

    aiResult.innerHTML = suggestion;

});

// ---------- Save Issue ----------

issueForm.addEventListener("submit",function(e){

    e.preventDefault();

    const issues = JSON.parse(localStorage.getItem("issues")) || [];

    const assets = JSON.parse(localStorage.getItem("assets")) || [];

    const selectedId = localStorage.getItem("selectedAsset");

    const asset = assets.find(a => a.id == selectedId);

    const issue = {

        id:"ISS-"+Date.now(),

        assetId:selectedId,

        assetName:asset ? asset.name : "Unknown",

        title:document.getElementById("title").value,

        priority:document.getElementById("priority").value,

        category:document.getElementById("category").value,

        reporter:document.getElementById("reporter").value,

        description:document.getElementById("description").value,

        status:"Reported",

        createdAt:new Date().toLocaleString()

    };

    issues.push(issue);

    localStorage.setItem("issues",JSON.stringify(issues));

    // ---------- Update Asset Status ----------

    if(asset){

        asset.status="Issue Reported";

        if(!asset.history){

            asset.history=[];

        }

        asset.history.push({

            date:new Date().toLocaleString(),

            action:"Issue Reported"

        });

    }

    localStorage.setItem("assets",JSON.stringify(assets));

    alert("Issue Submitted Successfully!");

    window.location.href="issues.html";

});