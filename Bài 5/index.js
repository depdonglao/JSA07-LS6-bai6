// function area(width, height) {
//     return width*height
// }

// let w=prompt("Nhập chiều dài")
// let h=prompt("Nhập chiều rộng")
// alert(area(w,h))

let registerForm=document.getElementById("registerForm")
// console.log(registerForm)

registerForm.addEventListener("submit", function (event) {
    event.preventDefault()
    let username = document.getElementById("username")
    console.log(username.value)
})