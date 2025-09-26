const info = document.createElement("div");
    info.style.cssText = `
        height: 300px;
        width: 200px;
        margin-top: 16px;
        margin-bottom: 16px;
        border: solid 3px grey;
        padding: 16px 12px 24px 12px;
        `;

const cardMeteo = document.querySelector(".cardMeteo");
const btn = document.getElementById("btnCharger");

cardMeteo.insertBefore(info, btn);

function addInfo(inf){
    info.textContent = inf
}

function bouton(){
    btn.classList.add("button__cardMeteo");
}

btn.addEventListener("mousedown", () => {
    btn.style.backgroundColor = "orange";
});

document.addEventListener("mouseup", () => {
    btn.style.backgroundColor = ""; 
});

async function getMeteo(){
    const response = await fetch ("https://prevision-meteo.ch/services/json/toulouse")
    return await response.json();
} 

getMeteo().then(data => {
    console.log(data);
})

btn.addEventListener("click", async () => {
    const data = await getMeteo();
        addInfo(`
        Condition actuelle : ${data.current_condition.condition}
        Température actuelle : ${data.current_condition.tmp} °C
        Température max du jour : ${data.fcst_day_0.tmax}°C
        Température min du jour : ${data.fcst_day_0.tmin}°C
        `);
        bouton();
    console.log("coucou ça marche");
})

// je n'arrive pas à faire le retour à la ligne, j'ai essayé avec <br> avec <p> et \n.. e pense qu'il fallait créer des h ou des p en amont mais je n'ai plus le temps :/