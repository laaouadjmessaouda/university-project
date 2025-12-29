fetch("../json/footer.json")
    .then(res => res.json())
    .then(data => {
        document.getElementById("footer").innerHTML = `<p>${data.year}</p>`
        document.getElementById("footer").innerHTML = `<p>${data.university}</p>`;
    });
