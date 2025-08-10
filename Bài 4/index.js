// let thongTinCanNhan = ["Vũ Xuân Huy", 17, false]
// console.log(thongTinCanNhan [3]) // Cách truy cập tới phần tử con
// console.log("Mang goc")
// console.log(thongTinCanNhan)

// Them phan tu
// thongTinCanNhan.push("Ha Long", "THPT...")

// thongTinCanNhan[2] = "Ha Long"
// console.log("Mang da cap nhat")

// console.log(thongTinCanNhan)

// console.log("Duyet danh sách")
// // i++ giống i = i + 1
// for(let i = 0; i < thongTinCanNhan.length; i++){
// console.log(thongTinCanNhan[i])
// }

//Tìm phần tử con
// console.log(thongTinCanNhan.indexOf(17))

//Xóa phần tử
//Xóa 17 và false trong mảng
// thongTinCanNhan.splice(1,2)
// console.log(thongTinCanNhan)

    //Object
// let person = {
//     firstName:"Vũ",
//     middleName:"Xuân",
//     lastName:"Huy",
//     age:17,
// }
// console.log("Gốc:")
// console.log(person)

// //Truy cập tới thuộc tính
// console.log(person.firstName)
// console.log(person["lastName"])

// //Thêm khóa mới
// person.queQuan = "Hải DƯơng"
// console.log("Sau khi thêm:")
// console.log(person)

// //Cập nhật phần tử
// person.queQuan = "Hải phòng"
// console.log("Sau khi cập nhật:")
// console.log(person)

// //Duyệt qua các thuộc tính
// for (let key in person){
//     console.log(key , ':' , person[key])
// }

// if ("middleName" in person){
//     console.log("middleName có trong object person, middleName: " + person.middleName)
// } else {
//     console.log("middleName không có trong person")
// }

// //Xóa phần tử
// delete person.age
// console.log("Sau khi xóa:")
// console.log(person)

//Kết hợp array và object
// let _class = {
//     tenLop:"12A11",
//     khoa:"K47 2023-2026",
//     hocSinh:[
//         "Vũ Xuân Huy", 
//         "Nguyễn Anh Đức",
//         "Nguyễn Văn C",
//         "Nguyễn Văn D",
//         "Nguyễn Văn E",
//         {maHs: "SV001", hoTen: "Vũ Xuân Huy"},
//         {maHs: "SV002", hoTen: "Nguyễn Anh Đức"},
//         {maHs: "SV003", hoTen: "Nguyễn Văn C"},
//         {maHs: "SV004", hoTen: "Nguyễn Văn D"},
//         {maHs: "SV005", hoTen: "Nguyễn Văn E"},
//     ],
// }

// console.log(_class)

//DOM
let heading = document.getElementById("heading")
let content = document.getElementById("content")

let oldHeading = heading.innerText
let oldContent = content.innerText

let newHeading = "Xung đột Thái Lan - Campuchia lan rộng dọc biên giới trước thềm đàm phán"
let newContent = "Thái Lan và Campuchia tiếp tục giao tranh trong ngày thứ 3 liên tiếp vào ngày 26/7. Xung đột biên giới đã khiến ít nhất 33 người thiệt mạng và hơn 170.000 người phải rời bỏ nhà cửa lan rộng khắp biên giới. Đây là cuộc đụng độ nghiêm trọng nhất giữa hai nước láng giềng trong một thập niên qua."

function nextNews(){
    heading.innerText = newHeading
    content.innerText = newContent

    alert("Đã thay đổi bài báo")
}

function lastNews(){
    heading.innerText = oldHeading
    content.innerText = oldContent

    alert("Đã thay đổi bài báo")
}