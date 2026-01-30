
// function calculatesumaverage  (...arr) {
//     let sum = 0
//      for (let i = 0; i <arr.length;i++ ) {
//         sum += arr[i]
//      }
//      return function () {
//         sum / arr.length
//      }
// }

// let arr = [100,400,500,300]


// let resule = arr.reduce(function(acc, cur) {

//    acc = acc + cur
//   return acc  
  
// },400) /arr.length
// console.log(resule)

let sortStudent = 0

let arrayNew = [40,50.5,80,90,100,35,67,56,80,90]
console.log(arrayNew.length)

let filterarray = 0 


//2 Lọc ra những bạn trên 80



// 3 Kiểm tra xem trong lớp có bạn nào 

 let somearray = arrayNew.some((value) => value >= 90)

 if (somearray) {
  console.log("Lớp có học sinh xuất sắc")
 }else {
  console.log("Lớp không có học sinh xuất sắc")
 }

 //4 Kiểm tra toàn bộ lớp có qua môn hay không
  const everyarray = arrayNew.every((value) => {
    return value > 50
  })

  if (everyarray) {
    console.log("Tất cá học sinh trong lớp đều qua môn")
  }else {
    console.log("Học sinh trong lớp có bạn rớt môn")
  }

  // 5 Lỗi đề sai

  const maparray = arrayNew.map((value) => {
    return value+5
  })
  console.log(maparray)



  // 6 Tính điểm trung bình 
   const reducearray = arrayNew.reduce((previ,current) => {
    previ  = previ + current
    return previ
   }) / arrayNew.length
   console.log(reducearray)

   let choice = 0
   do {
    choice = Number(prompt(
      "Menu Quản lý học sinh\n"+
      "1. In ra điểm thoe thứ tự từ bé đến lớn\n"+
      "2. Lọc ra những bạn có điểm trên 80\n"+
      "3. Kiểm tra xem toàn bộ lớp có qua môn hay không\n"+
      "4. Kiểm tra xem toàn bộ lớp có học sinh xuất sắc hay không\n"+
      "5. ĐỀ sai cộng 5 điểm\n"+
      "6. Tính điểm trung bình của lớp \n"+
      "7. Thoát \n"+
      "Mời bạn nhập lựa chọn"
    ))

    switch(choice) {
      case 1: {
        sortStudent = arrayNew.sort((a,b) => a - b)
        arrayNew.forEach(() => arrayNew)
        console.log(arrayNew)
        break
      }
      case 2: {
        filterarray =  arrayNew.filter((element) => element >= 80 )
        console.log(filterarray)
        break
      }
      case 3 : {
        
      }
    }
   }while (choice !== 7)