const players = [
" Lionel Messi",
  "Cristiano Ronaldo  ",
  "Kevin De Bruyne ",
  "Luka Modrić  ",
  "Virgil van Dijk",
  "Sergio Ramos  ",
  "Erling Haaland  ",
  "Mohamed Salah  ",
  "Manuel Neuer   ",
  "Alisson Becker   "
]

let uperCasePlayer = players.map((value)=> {
    return value.toUpperCase()
})
console.log(uperCasePlayer)