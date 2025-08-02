"use client";
import { useState } from "react";
import { ArrowDown } from "./arrowDown";
import Header from "./fonts/components/Header";

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectValue, setSelectValue] = useState("Option 1");
  const updateValue = (value: string) => {
    setSelectValue(value);
    setIsOpen(false);
  };

  return (
    <div className="text-white bg-slate-50 Parent h-screen">

  
      {/* <div className=" inline-block m-4 p-4  bg-white border rounded-lg shadow-lg">
        <img
          className="skew-y w-72 h-64 object-contain border-none rounded-lg"
          src="https://images.unsplash.com/photo-1732740676396-ece9a9148342?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzfHx8ZW58MHx8fHx8"
          alt="img"
        />
        <h1 className="text-2xl ">Hello</h1>
        <p className="mb-4 ">This is my div</p>
        <button className="  transition hover:-translate-y-1  shadow-md shadow-cyan-500/50 p-2 text-white rounded-lg cursor-pointer bg-cyan-500">
          Say Hello
        </button>
      </div> */}
      <h1>This is a title</h1>
      <h2>This is a subtitle</h2>
      <p>This is a paragraph</p>
      <a href="https://freecodecamp.org">This is an anchor</a>
      <div className="my-4">
        <button className=" btn btn-primary">This is a primary button</button>
      </div>
      <div className="my-4">
        <button className=" btn btn-secondary">
          This is a secondary button
        </button>
      </div>
      <div className="my-4">
        <button disabled className=" btn btn-secondary">
          This is a disabled button
        </button>
      </div>
      <div>
        <input title="1" placeholder="E-mail" className=" " type="text" />
      </div>
      <div>
        <input
          title="2"
          disabled
          placeholder="E-mail"
          className="  "
          type="text"
        />
      </div>
      <input title="3" placeholder="E-mail" className=" " type="date" />
      <div className="flex items-start my-4">
        <input type="checkbox" className="border-slate-700 " id="checkbox" />

        <label htmlFor="checkbox" className="">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit maiores
          inventore labore eaque itaque cupiditate corrupti nemo commodi, facere
          reiciendis illo similique impedit voluptas magni quasi esse, pariatur
          numquam animi?
        </label>
      </div>
      <div>
        <select title="1" className="  " name="Title" id="">
          <option value="" className="">
            Option 1
          </option>
          <option value="" className="">
            Option 2
          </option>
        </select>
        {/* <h1>This is another title</h1>
        <h2>This is a subtitle</h2> */}
      </div>
      <div className="Select">
        <div
          className="flex items-center justify-between child"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span>{selectValue}</span>
          <div className={isOpen ? "rotate-180" : "rotate-0"}>
            <ArrowDown />
          </div>
        </div>
        {isOpen && (
          <div className="flex flex-col divide-y ">
            <ul>
              <li
                className="child border-t"
                onClick={() => updateValue("Option 1")}
              >
                Option 1
              </li>
              <li
                className="child border-t"
                onClick={() => updateValue("Option 2")}
              >
                Option 2
              </li>
              <li
                className="child border-t"
                onClick={() => updateValue("Option 3")}
              >
                Option 3
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
