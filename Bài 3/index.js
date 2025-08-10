    // Toán tử học trong javascript
// // cộng
// let x = 5;
// let y = 10;

// // phép cơ bản
// console.log(x+y)
// console.log(x-y)
// console.log(x*y)
// console.log(x/y)

// // phép nâng cao
// console.log(x**y) // x mũ y
// console.log(x%y) // chia có dư

    // Toán tử gán
// let a = 10;
// a = a + 5;

// a += 5; // a = a + 5 = 20
// console.log(a)

// a -= 5; // a = a - 5 = 15
// console.log(a)

// a *= 5; // a = a * 5 = 75
// console.log(a)

// a /= 5; // a = a / 5 = 15
// console.log(a)

// a **= 2; // a = a ** 2 = 225
// console.log(a)

// a %= 2; // a = a % 2 = 1
// console.log(a)

//     // Toán tử so sánh
// let a = 10;
// let b = 5;

// console.log("Toán tử so sánh lớn hơn: ", a, ">", b, "là", a > b)
// console.log("Toán tử so sánh bé hơn: ", a, "<", b, "là", a < b)
// console.log("Toán tử so sánh bẻ hơn hoặc bằng:", a, "<=", b, "là", a <= b)
// console.log("Toán tử so sánh lớn hơn hoặc bằng: ", a, ">=", b, "là", a >= b)
// console.log("Toán tử so sánh bằng:", a, "=", b, "là", a == b)
// console.log("Toán tử so sánh khác (Không bằng): ", a, "khác", b, "là", a !
// 


// let c = 10 //Kiểu số
// let d = "10" //Kiểu chữ

// console.log("Toán so sánh '==': ", c == d) //so sánh không quan tâm tới kiểu dữ liệu
// console.log("Toán so sánh '===': ", c === d) //so sánh quan tâm tới kiểu dữ liệu

    //Toán tử logic
// let temp = true
// console.log("Giá trị gốc: ", temp)
// console.log("Giá trị phủ định: ", !temp)

// let a = true;
// let b = false;
// console.log(a || b); // Kết quả: true
// console.log(b || false); // Kết quả: false

// console.log(a && b); // Kết quả: false
// console.log(a && true); // Kết quả: true


    //Câu điều kiện
//Cấu trúc
// if (dieu-kien-can-kiem-tra){
//     //Khoi lenh can thuc hien khi dieu kien dung
// } else {
//     //Khoi lenh can thuc hien khi dieu kien sai
// }

//Ví dụ
// let grade = 9
// if (grade > 8){
//     console.log("Bạn thật giỏi")
// } else {
//     console.log("Bạn cần phải ôn tập thêm để cải thiện")
// }

// Cấu trúc else if
// if (dieu-kien-can-kiem-tra-1){
//     //Khối lệnh cân thực hiện khi điều đúng
// }else if(dieu-kien-can-kiem-tra-2){
// }
// else if(dieu-kien-can-kiem-tra-3){
// }else{
//     //Khối lệnh cần thực hiện khi điều kiện bên trên sai
// }

//Ví dụ
// let diem = 8
// if (diem >= 9) {
// console.log("Bạn học lực giỏi, điểm của bạn là:", diem)
// }else if (diem >= 7){
// console.log("Bạn học lực khá, điểm của bạn là:", diem)
// }else if (diem >= 5){
// console.log("Bạn học lực trung bình, điểm của bạn là: ", diem)
// }else{
// console.log("Bạn học lực kém, điểm của bạn là: ", diem)
// }

    //Vòng lặp
//for
console.log("Vòng lặp 1 từ 1 đến 10 với for")
for(let i=1; i <=10; i=i+1){
    console.log("Result: ", i)
}
//while
console.log("Vòng lặp 1-100 dùng while")
let i = 1
while (i <= 100){
    console.log(i);
    i++;
}
