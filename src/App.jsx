import{ useState,useEffect } from "react"
function App()
{
  const[time,setTime] = useState("");
  const[running,setRunning] = useState(false);
  useEffect(() => {
    let interval;
    if (running && time > 0 )
    {
      interval = setInterval (()=>{
        setTime(prevTime => prevTime - 1)
      },1000)
    }
    if(time === 0 && running)
    {
      setRunning(false);
      alert("time up!");
    }
    return()=>clearInterval(interval);

  },[running,time])
  function handlechange()
  {
    setRunning(false);
    setTime(0);
  }
  return(
    <div style  ={{textAlign:"center"}}>
      <h1>COUNTDOWN TIMER</h1>
     <input
     type = "number"
     value= {time}
     placeholder="enter sec:"
     onChange ={(e)=>setTime(Number(e.target.value))}
     />
     <button onClick={()=>setRunning(true)}>START</button>
     <button onClick = {()=>setRunning(false)}>PAUSE</button>
     <button onClick ={handlechange}>RESTART</button>
     <h3>Time:{time}seconds</h3>
    </div>
  )
}export default App