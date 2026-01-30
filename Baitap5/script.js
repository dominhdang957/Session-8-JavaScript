const players = [
  "Lionel Messi - Forward - 30 - 20 - 35",
  "Cristiano Ronaldo - Forward - 28 - 8 - 33",
  "Kevin De Bruyne - Midfielder - 10 - 22 - 32",
  "Luka Modrić - Midfielder - 6 - 14 - 31",
  "Virgil van Dijk - Defender - 5 - 2 - 34",
  "Sergio Ramos - Defender - 7 - 1 - 30",
  "Erling Haaland - Forward - 36 - 5 - 30",
  "Mohamed Salah - Forward - 25 - 10 - 34",
  "Manuel Neuer - Goalkeeper - 0 - 1 - 28",
  "Alisson Becker - Goalkeeper - 0 - 0 - 29"
];

function reportTopPerformers(minPerformance, players) {
  const result = players
    .map(p => p.split(" - "))
    .map(p => [p[0], Number(p[2]) + Number(p[3])])
    .filter(p => p[1] >= minPerformance)

  result.forEach(p => console.log(p[0] + ": " + p[1]))

  const total = result.reduce((sum, p) => sum + p[1], 0)

  console.log("Tổng hiệu suất: " + total)

  return total
}
reportTopPerformers(30,players)
