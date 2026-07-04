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
    <div className="">
      <div className="flex flex-row justify-center gap-10 pt-10">
        <button className="text-4xl pt-3 px-2 bg-green-700" onClick={clickplus}>+</button>
        <button className="text-4xl bg-green-700 px-4 py-3" onClick={clickmin}>-</button>
      </div>
      <br />
      <div className="flex justify-center">
        <div> <label htmlFor="">counter: </label>{counter}</div>
      </div>
    </div>
  );
}
