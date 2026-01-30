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



function reportByPosition(players) {
  const data = players.map(p => p.split(" - "))

  const positions = ["Forward", "Midfielder", "Defender", "Goalkeeper"]

  let totalMatchesAll = 0

  console.log("BÁO CÁO HIỆU SUẤT THEO VỊ TRÍ")

  positions.forEach(pos => {
    const group = data.filter(p => p[1] === pos)
    if (group.length === 0) {
      return
    }

    const totalGoals = group.reduce((s, p) => s + Number(p[2]), 0)
    const totalAssists = group.reduce((s, p) => s + Number(p[3]), 0)
    const totalMatches = group.reduce((s, p) => s + Number(p[4]), 0)
    const avg = ((totalGoals + totalAssists) / totalMatches).toFixed(2)

    totalMatchesAll += totalMatches

    console.log("")
    console.log(pos + ":")
    console.log("- Số cầu thủ:", group.length)
    console.log("- Tổng bàn thắng:", totalGoals)
    console.log("- Tổng kiến tạo:", totalAssists)
    console.log("- Tổng số trận:", totalMatches)
    console.log("- Trung bình hiệu suất/trận:", avg)
  })

  console.log("")
  console.log("Tổng bàn thắng toàn đội:", totalMatchesAll)
}

reportByPosition(players)
