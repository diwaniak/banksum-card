// Efek 3D Card
const card = document.querySelector(".card");

document.addEventListener("mousemove", (e) => {

    const x = (e.clientX / window.innerWidth) - 0.5;
    const y = (e.clientY / window.innerHeight) - 0.5;

    card.style.transform = `
        perspective(900px)
        rotateY(${x * 15}deg)
        rotateX(${-y * 15}deg)
    `;

});

// Membaca JSON
fetch("assets/profile.json")
.then(res => res.json())
.then(data => {

    document.getElementById("company").innerHTML = data.company;
    document.getElementById("name").innerHTML = data.name;
    document.getElementById("position").innerHTML = data.position;
    document.getElementById("email").innerHTML = "📧 " + data.email;
    document.getElementById("address").innerHTML = "📍 " + data.address;

});