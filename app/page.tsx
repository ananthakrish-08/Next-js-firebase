"use client"
import {useState} from "react"
import Image from "next/image";

export default function Home() {
  const [counter,setcounter] =useState(0)
  function clickplus() {
    setcounter(counter+1)
  };
  function clickmin() {
    setcounter(counter-1)
  }
  return (
    
    <div className="flex flex-col justify-center items-center">
      <div className="flex flex-row  gap-30 pt-20">
        <button className="text-lg rounded shadow-lg shadow-gray-600 size-10 bg-amber-300" onClick={clickplus}>+</button>
        <button className="text-lg rounded shadow-lg px-1 shadow-gray-600 size-10 bg-amber-300" onClick={clickmin}>-</button>
      </div>
      <br />
      <div className="flex ">
        <div> <label htmlFor="">counter: </label>{counter}</div>
      </div>
    </div>
  );
}
