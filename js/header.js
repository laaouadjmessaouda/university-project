fetch("../json/header.json")
    .then(res => res.json())
    .then(data => {
        document.getElementById("header").innerHTML = `
            <h1>${data.university}</h1>
            <h3>${data.faculty}</h3>
            <h3>${data.departement}</h3>
        `;
    })
    .catch(() => console.log("Header JSON not loaded"));

