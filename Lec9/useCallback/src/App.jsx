import { useState } from 'react'
import {  useRef } from 'react'

function App() {
  
function play(){
  videoControl.current.play();
}
function stop(){
  videoControl.current.stop();
}
function reset(){
  videoControl.current.currentTime=0;
}
function forward(){
  videoControl.current.currentTime =videoControl.current.currentTime+10;
}
  

  return (
    <>
      <video ref={videoControl} src=""></video>
      <button onClick={play}> play</button>
      <button onClick={stop}> stop</button>
      <button onClick={reset}> reset</button>
      <button onClick={forward}> forward</button>
    </>
  )}

export default App
