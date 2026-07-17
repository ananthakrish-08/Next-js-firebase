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
  function resetcounter() {
    setcounter(0)
  }
  return (
    <div className="flex flex-col items-center gap-20 pt-40 dark:text-white">
      <div>
        <h1 className="font-bold text-3xl">Counter APP</h1>
      </div>
      <div className="font-bold text-2xl">
        {counter}
      </div>
      <div className="flex flex-row justify-between gap-10">
        <button className="size-15 rounded-full text-lg text-white font-bold cursor-pointer bg-green-500 shadow-lg shadow-gray-600" onClick={clickplus}>
          +
        </button>
        <button className="size-15 rounded-full text-lg text-white font-bold cursor-pointer bg-red-500 shadow-lg shadow-gray-600" onClick={clickmin}>
          -
        </button>
      </div>
      <div>
        <button className="bg-sky-500 p-2 rounded-lg shadow-lg shadow-gray-500 cursor-pointer" onClick={resetcounter}> Reset </button>
      </div>
    </div>
  );
}
