let users = [
  { id: "1360015", password: "12345", name: "Abdulloh" },
  { id: "1360016", password: "abc", name: "Zarina" },
  { id: "1000", password: "mars", name: "Begzod" },
  {id: "666", password: "blod mars", name: "Begzod"}
];
let form = document.querySelector(`form`)
let inputtid = document.getElementById(`userId`)
let inputpas =document.getElementById(`userPass`)

form.addEventListener(`submit`, (e)=>{
    e.preventDefault()

    let aydi = inputtid.value.trim();
    let pass = inputpas.value.trim();

    const user = users.find((u) => u.id === aydi && u.password === pass)

    if (user) {
    alert(`blad keldingmi`)
    window.location.href = "../ikkinchi/shop.html";
    } else {
    alert(`a dalbayob iromiyasanmi`)
    }
})




