// 第19週：タイマー/ストップウォッチアプリ - 設計と基本実装（開始コード）
// ここから一緒に実装していきます
const displayEl = document.getElementById("display") as HTMLDivElement;
const startBtn = document.getElementById("startBtn") as HTMLButtonElement;
const stopBtn = document.getElementById("stopBtn") as HTMLButtonElement;
const resetBtn = document.getElementById("resetBtn") as HTMLButtonElement;
const stopwatchModeBtn = document.getElementById("stopwatchMode") as HTMLButtonElement;
const timerModeBtn = document.getElementById("timerMode") as HTMLButtonElement;
const minutesInput = document.getElementById("minutes") as HTMLInputElement;
const secondsInput = document.getElementById("seconds") as HTMLInputElement;
const setTimerBtn = document.getElementById("setTimerBtn") as HTMLButtonElement;

type Mode="stopwatch" | "timer";

let isRunning:boolean=false;
let elapsedTime:number=0;
let intervalId:number|null=null;
let timerDuration:number = 0;
let remainingTime:number=0;
let mode: Mode = "stopwatch";

function formatTime(seconds:number):string {
  const hours = Math.floor(seconds /3600);
  const minutes = Math.floor((seconds %3600)/60);
  const secs = seconds%60;
  //padStart(2,"0"):2桁になるまで、左を"0"で埋める
  return [hours,minutes,secs]
    .map(n=>String(n).padStart(2,"0"))
    .join(":");
}

function start():void {
  //すでに動いている場合は何もしない
  if (isRunning) return;
  
  isRunning=true;

  //1秒ごとにelapsedTimeを増やして表示を更新
  intervalId = setInterval(()=>{
    if (mode === "stopwatch") {
      elapsedTime++;
    } else {
      elapsedTime--;
      if (remainingTime<=0) {
        stop();
        remainingTime=0;
        playAlarm();
      }
    }
    updateDisplay();
  },1000);

  updateButtons();
}

function stop():void {
  //動いていない場合は何もしない
  if (!isRunning) return;
  isRunning=false;

  //タイマー停止
  if (intervalId!==null) {
    clearInterval(intervalId)
    intervalId=null
  }
  updateButtons();
}

function reset():void {
  //停止
  stop();
  if (mode==="stopwatch") {
    //時間を0に戻す
    elapsedTime=0;
  } else {
    remainingTime = timerDuration;
  }
  updateDisplay();
  updateButtons();
}

function updateDisplay() : void {
  const time=mode==="stopwatch" ? elapsedTime:remainingTime;
  displayEl.textContent=formatTime(elapsedTime);

  //残り10秒以下で警告
  if(mode==="timer" && remainingTime <=10 && remainingTime>0) {
    displayEl.classList.add("warning");
  } else {
    displayEl.classList.remove("warning");
  }
}

function updateButtons() : void {
  if (isRunning) {
    //1,押せなくなる
    startBtn.disabled=true;
    stopBtn.disabled=false;
    resetBtn.disabled=true;
    setTimerBtn.disabled=true;
    //2,押せないボタンはそもそも表示しない
    // startBtn.style.display="none";
    // stopBtn.style.display="block";
    // resetBtn.style.display="none";
    //3,エラー出す(alert)
  } else {
    startBtn.disabled=false;
    stopBtn.disabled=true;
    // resetBtn.disabled=elapsedTime===0;
    resetBtn.disabled=(mode === "stopwatch" ? elapsedTime===0 : remainingTime===0);
    setTimerBtn.disabled=false;
    // startBtn.style.display="block";
    // stopBtn.style.display="none";
    // resetBtn.style.display=elapsedTime===0 ? ;
  }
}

function setTimer():void {
  const minutes = parseInt(minutesInput.value);
  const seconds = parseInt(secondsInput.value);

  if (isNaN(minutes) || isNaN(seconds)) {
    alert("数値を入力してください")
    return;
  }

  if (minutes<0 || seconds<0) {
    alert("正の数を入力してください")
    return;
  }

  if (minutes===0 || seconds===0) {
    alert("0より大きい数を入力してください")
    return;
  }

  timerDuration=minutes*60+seconds;
  remainingTime=timerDuration;
  updateDisplay();
}

function startTimer():void {
  if (isRunning) return;

  isRunning = true;
  remainingTime=timerDuration;

  intervalId=setInterval(() => {
    remainingTime--;

    if (remainingTime<=0) {
      //タイマー終了
      stop();
      playAlarm();
    }
    updateDisplay();
  }, 1000);
}

function playAlarm():void {
  //1アラート
  alert("時間です！")
  //2ブラウザの通知
  // if (Notification.permission==="granted") {
  //   new Notification("タイマー",{body:"時間です！"});
  // }
  //3音鳴らす
  // ~ = new Audio()
  // Audio.play()
}

function switchMode(newMode:Mode): void{
  if (isRunning) {
    alert("停止してからモードを切り替えてください");
    return;
  }

  mode = newMode;
  reset();
  updateUI();
}

function updateUI():void {
  if (mode==="stopwatch") {
    document.getElementById("timerSettings")!.style.display="none";
    stopwatchModeBtn.classList.add("active");
    timerModeBtn.classList.remove("active");
  } else {
    document.getElementById("timerSettings")!.style.display="block";
    stopwatchModeBtn.classList.remove("active");
    timerModeBtn.classList.add("active");
  }
  updateDisplay();
  updateButtons();
}


startBtn.addEventListener("click",start);
stopBtn.addEventListener("click",stop);
resetBtn.addEventListener("click",reset);
stopwatchModeBtn.addEventListener("click", () => switchMode("stopwatch"));
timerModeBtn.addEventListener("click", () => switchMode("timer"));
setTimerBtn.addEventListener("click",setTimer);

updateUI();
