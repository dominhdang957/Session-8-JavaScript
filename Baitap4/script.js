const players = [
" Lionel Messi - Forward     ",
  "Cristiano Ronaldo - Forward  ",
  "Kevin De Bruyne - Midfielder ",
  "Luka Modrić - Midfielder  ",
  "Virgil van Dijk - Defender ",
  "Sergio Ramos - Defender  ",
  "Erling Haaland - Forward  ",
  "Mohamed Salah - Forward  ",
  "Manuel Neuer - Goalkeeper  ",
  "Alisson Becker - Goalkeeper  "
]

function getReversedNames(players) {
  return players
    .map(p => p.split(" - ")[0])
    .reverse()
}
console.log(getReversedNames(players))