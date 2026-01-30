const squad = [

    ["Đỗ Minh Đặng", 10, "ST"],

    ["Rô béo", 5, "MF"],

    ["Carlos", 2, "DF"],

    ["Ronaldo", 12, "FW"],

    ["Elison", 0, "GK"],

    ["Cufa", 7, "MF"]

];
let choice = 0
let findPlayer = 0
let player = 0
let findPosition = 0
let position = 0
let totalGoals = 0
let is0Goal = 0
let iseveryGoal = 0
do {
    choice = Number(prompt( 
        `---Quản lý đội bóng----\n
        1. Xem danh sách.\n
        2. Tìm kiếm .\n
        3. Lọc vị trí.\n
        4. Tổng bàn thắng.\n
        5. Kiểm tra hiệu suất.\n
        6. Thoát\n
        Nhập lựa chọn của bạn`
    ))
    switch(choice) {
        case 1 : {
            squad.forEach((item) => {
            console.log (`Tên cầu thủ: ${item[0]} - Bàn thắng: ${item[1]} - Vị trí: ${item[2]}`)
             })
             break
        }
        case 2 : {
            player = prompt("Nhập tên cầu thủ bạn cần tìm")
            if (!player) {
                alert("Bạn cần nhập vào tên cầu thủ")
                continue
            }
            findPlayer = squad.find((element) => {
                  return element[0] === player
            })
            if (findPlayer) {
                console.log (`Cầu thủ bạn tìm là : ${findPlayer[0]} - Bàn thắng: ${findPlayer[1]} - Vị trí: ${findPlayer[2]}`)
            }else {
                console.log("Không có cầu thủ bạn tìm")
            }
            break

        }
        case 3: {
            position = prompt("Nhập vị trí cầu thủ bạn muốn tìm")
            findPosition = squad.filter((value) => {
                return value[2] === position 
            })
            if (findPosition) {
                console.log(`Vị trí bạn tìm là : ${findPosition[0]} - Bàn thắng: ${findPosition[1]} - Vị trí: ${findPosition[2]}`)
            }else {
                console.log ("Không có vị trí đó trong đội hình")
            }
            break

        }
        case 4: {
            totalGoals =  squad.reduce((previous,current) => {
                return previous + current[1]
            },0)
            console.log(`Tong số bàn thắng là: ${totalGoals}`)
        break    
        }
        case 5 : {
            is0Goal =  squad.some((value) => value[1] <= 0)

            iseveryGoal = squad.every((value) => value[1] > 0)

            is0Goal ? console.log(`Có cầu thủ chưa ghi bàn`) : console.log(`Tất cả cầu thủ đều đã ghi bàn`)
            iseveryGoal ? console.log(`Tat cả đều đã ghi bàn ${squad}`) : console.log(`Có cầu thủ chưa ghi bàn`)
        break
        }
        case 6: {
            alert("Thoát chương trình...........")
            break
        }

        
    }
}while(choice !== 6)


