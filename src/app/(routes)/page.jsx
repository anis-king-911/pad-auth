"use client";

import { useState, createContext } from "react";
export const UserContext = createContext();

import Header from "@/components/header";

function HomePage() {
  const [getUserState, setUserState] = useState(false);

  // const user = {
  //   name: "Anis King",
  //   email: "anis@gmail.com",
  //   avatar: "./F9szKkuboAARFOi.jpg",
  //   password: "$$$$$$$$$$$",
  // }

  const user = {
    name: process.env.NEXT_PUBLIC_NAME,
    email: process.env.NEXT_PUBLIC_EMAIL,
    avatar: process.env.NEXT_PUBLIC_AVATAR,
    password: process.env.NEXT_PUBLIC_PASSWORD,
  }

  function HandleChange(event) {
    const value = event.target.id;
    const state = value === "on" ? true : value === "off" ? false : false;

    setUserState(state);
  }

  return <UserContext.Provider
    value={{ user: getUserState ? user : null }}
  >
    <main className="bg-white max-w-96 mx-auto min-h-[calc(100vh-1rem)] p-1 border-2 border-gray-800 rounded-md">
      <Header />
      <fieldset className="mt-4 border-2 border-slate-800 rounded-md">
        <legend className="bg-slate-800 py-1 px-3 ml-2 rounded-md text-white">Setting The User State</legend>

        <form
          autoComplete="off"
          className="p-2 gap-1 grid"
        >
          <div className="flex items-center justify-between">
            <label htmlFor="">Check when user on</label>
            <input type="radio" id="on" name="UserState" defaultChecked={getUserState ? true : false} onInput={HandleChange} />
          </div>

          <div className="flex items-center justify-between">
            <label htmlFor="">Check when user off</label>
            <input type="radio" id="off" name="UserState" defaultChecked={getUserState ? false : true} onInput={HandleChange} />
          </div>
        </form>
      </fieldset>
    </main>
  </UserContext.Provider>
}

export default HomePage;