import { save } from "./localStrage"
import { load } from "./localStrage";

interface User {
  name:string;
  age:number;
}

save("user",{name:"太郎",age:18})

const user=load<User>("user")
if (user!=null) {
  console.log(user.name)
}

//状態
let count =0
const countDisplay = document.getElementById("count") as HTMLSpanElement

function updateDisplay():void{
  countDisplay.textContent = String(count)
}

updateDisplay()

function increment():void{
  count++
  updateDisplay()
}

document.getElementById("btn")?.addEventListener("click",increment)