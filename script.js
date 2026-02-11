console.log("Hello")//-вывод в консоль
const btn = document.querySelector(".btn")//- создаёт переменную
const lvl = document.querySelector(".messages")//- создаёт переменную и добираемся до тега на странице
let txt = document.querySelector(".text")//- создаёт переменную
console.log(btn) 
btn.addEventListener("click",function (){//- добовляет функцию, которая сработает при клики на кнопку
    lvl.append(txt.value)//- добовляет один тег в нуторь другого
    txt.value = ""
})
// // const btn2 = document.querySelector(".btn")
// // console.log(btn2)
// // btn2.addEventListener("click",function (){
// //     // alert("Are you ready to do this action? To confirm the action on this site, click OK.")
// //     confirm("You click to that button!")
// // })
document.addEventListener("keydown",function (event){//- добовляет функцию
    if (event.key == "Enter"){//-ставит условие нажатия кнопки Enter
        const p = document.createElement("p")//- создаёт переменную и записываем в неё новый тег
        p.innerHTML = txt.value
    lvl.append(p)
    txt.value = ""
    }
    // console.log(event)
})
// for(let i=0; i<999; i++){
//     console.log("Why?")
// }