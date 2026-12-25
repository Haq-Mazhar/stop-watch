let start = document.getElementById("start")
let store = document.getElementById("store")
let stop = document.getElementById("stop")
let clear = document.getElementById("clear")
let display = document.getElementById("timer")
let ul =document.getElementById("list")
let second = 0
let timer = null
let arry = []

// // setTimeout run only one timer
// // setInterval run every second

// setTimeout(()=>{
//     alert("test")
// },1000)

store.addEventListener("click",function(){
    arry.push(display.innerText)
    // console.log(arry)
    ul.innerHTML=""
    for(var value of arry <= 5){
        ul.innerHTML+=`
        <li>${value}</li>
        `
    }
    // if(arry.length==5){
    //     second=0
    //     clearInterval(timer)
    //     start.disabled=false
    //     arry=[]
    // }
})


clear.addEventListener("click",function(){
    second=0
    clearInterval(timer)
    start.disabled=false
    display.innerText="00:00:00"
})    

start.addEventListener("click",function(){
  timer=setInterval(()=>{
        updatetime()
        start.disabled= true
    }, 10)

})

stop.addEventListener("click",function(){

    clearInterval(timer)
    start.disabled=false
})


function updatetime(){
    second=second+1
    let hrs = Math.floor(second/3600);
    let min = Math.floor((second%3600)/60)
    let sec = second%60

    console.log(hrs+":"+min+":"+sec)
    display.innerText=hrs.toString().padStart(2,"00")+":"+min.toString().padStart(2,"00")+":"+sec.toString().padStart(2,"00")



}

