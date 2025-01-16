import User from "@/icons/user";
import Lock from "@/icons/lock";
import Gear from "@/icons/gear";
import Edit from "@/icons/edit";
import Off from "@/icons/off";
import Upload from "@/icons/upload";

import { useState, useContext, useRef } from "react";
import { UserContext } from "@/app/(routes)/page";

import Dialog from "../dialog";
import {
  TabsContainer,
  TabsControl,
  TabsContent,
  TabsNav
} from "../tabs";
import useForms from "@/utils/useForms";

function ActiveUser() {
  const { user } = useContext(UserContext);
  const [getUserState, setUserState] = useState(false);
  const [getActiveTab, setActiveTab] = useState("Profile");

  return <>
    <button
      type="button"
      onClick={event => setUserState(prev => !prev)}
    >
      {user?.avatar ?
        <img
          alt={user?.name}
          src={user?.avatar}
          className="size-7 rounded-md"
        /> : <User className="size-7 p-0.5 border-2 border-gray-800 rounded-md" />}
    </button>

    <Dialog Title={getActiveTab} isOpen={getUserState} setClose={setUserState}>
      <TabsContainer defaultTab="Profile" className="flex">
        <TabsControl className="min-h-96 py-2 pr-2 gap-2 flex flex-col border-r-2 border-slate-800" /* controlPosition="center" */>
          <TabsNav
            as="button"
            tab="Profile"
            onClick={() => setActiveTab("Profile")}
            className="p-1 border-2 border-slate-800 rounded-md"
          ><User className="size-4" />
          </TabsNav>
          <TabsNav
            as="button"
            tab="Security"
            onClick={() => setActiveTab("Security")}
            className="p-1 border-2 border-slate-800 rounded-md"
          ><Lock className="size-4" />
          </TabsNav>
          <TabsNav
            as="button"
            tab="Settings"
            onClick={() => setActiveTab("Settings")}
            className="p-1 border-2 border-slate-800 rounded-md"
          ><Gear className="size-4" />
          </TabsNav>
        </TabsControl>

        <TabsContent tab="Profile" className="py-2 pl-2 w-full">
          <Profile />
        </TabsContent>
        <TabsContent tab="Security" className="py-2 pl-2 w-full">
          <Security />
        </TabsContent>
        <TabsContent tab="Settings" className="py-2 pl-2 w-full">
          <Settings />
        </TabsContent>
      </TabsContainer>
    </Dialog>
  </>
}

function Profile() {
  const { user } = useContext(UserContext);

  return <>
    <div className="w-full gap-2 flex items-start">
      {user?.avatar ?
        <img src={user?.avatar} alt={user?.name} className="size-28 rounded-md" /> :
        <User className="size-28 p-0.5 border-2 border-gray-800 rounded-md" />}
      <table className="flex-1">
        <tbody className="text-sm text-left">
          <tr>
            <td>Name</td>
            <td className="font-black">: {user?.name}</td>
          </tr>
          <tr>
            <td>Email</td>
            <td className="font-black">: {user?.email}</td>
          </tr>
          <tr>
            <td>Phone</td>
            <td className="font-black">: {user?.phone}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div className="flex gap-1 justify-end">
      <button
        type="button"
        onClick={() => {
          console.log("sign out");
        }}
        className="bg-rose-400 p-1 border-2 border-gray-800 rounded-md"
      ><Off className="size-4" /></button>
      <button
        type="button"
        onClick={() => {
          console.log("move to settigns tab");
        }}
        className="bg-amber-400 p-1 border-2 border-gray-800 rounded-md"
      ><Edit className="size-4" /></button>
    </div>
  </>
}

function Security() {
  const { user } = useContext(UserContext);

  function HandleSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const data = useForms(form);

    console.log(data);
  }

  return <form autoComplete="off" onSubmit={HandleSubmit}>
    <div className="grid gap-2">
      <div className="flex flex-wrap items-center justify-between">
        <label htmlFor="" className="ml-4 text-xs font-black">Password :</label>
        <input
          id="password"
          type="password"
          name="password"
          placeholder="password"
          className="w-full px-1 py-0.5 border-2 border-slate-800 rounded-md"
        />
      </div>
      <div className="flex flex-wrap items-center justify-between">
        <label htmlFor="" className="ml-4 text-xs font-black">Confirm Password :</label>
        <input
          id="confirmPassword"
          type="password"
          name="confirmPassword"
          placeholder="confirm password"
          className="w-full px-1 py-0.5 border-2 border-slate-800 rounded-md"
        />
      </div>

      <div className="w-full flex justify-end">
        <button
          type="submit"
          className="bg-emerald-400 p-1 border-2 border-gray-800 rounded-md"
        ><Upload className="size-4" /></button>
      </div>
    </div>
  </form>
}

function Settings() {
  const FileInputRef = useRef(null);
  const { user } = useContext(UserContext);

  function HandleSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const data = useForms(form);

    console.log(data);
  }

  return <>
    <form autoComplete="off" onSubmit={HandleSubmit} className="grid gap-2">
      <div className="flex flex-wrap items-center justify-between">
        <label htmlFor="" className="ml-4 text-xs font-black">Name :</label>
        <input
          id="name"
          type="text"
          name="name"
          placeholder="name"
          className="w-full px-1 py-0.5 border-2 border-slate-800 rounded-md"
        />
      </div>
      <div className="flex flex-wrap items-center justify-between">
        <label htmlFor="" className="ml-4 text-xs font-black">Email :</label>
        <input
          id="email"
          type="email"
          name="email"
          placeholder="email"
          className="w-full px-1 py-0.5 border-2 border-slate-800 rounded-md"
        />
      </div>
      <div className="flex flex-wrap items-center justify-between">
        <label htmlFor="" className="ml-4 text-xs font-black">Phone Number :</label>
        <input
          id="phone"
          type="number"
          name="phone"
          placeholder="Phone Number"
          className="w-full px-1 py-0.5 border-2 border-slate-800 rounded-md"
        />
      </div>
      <div className="flex flex-wrap items-center justify-between">
        <label htmlFor="" className="ml-4 text-xs font-black">Avatar :</label>
        <div className="w-full gap-1 flex">
          <input
            id="avatar"
            type="url"
            name="avatar"
            placeholder="avatar, image url"
            className="w-full px-1 py-0.5 border-2 border-slate-800 rounded-md"
          />
          <input
            id="files"
            type="file"
            name="files"
            accept="image/*"
            ref={FileInputRef}
            hidden
          />
          <button
            type="button"
            onClick={() => FileInputRef?.current?.click()}
            className="whitespace-nowrap bg-sky-400 px-2 py-0.5 border-2 border-slate-800 rounded-md"
          >Choose File</button>
        </div>
      </div>
      <div className="w-full flex justify-end">
        <button
          type="submit"
          className="bg-emerald-400 p-1 border-2 border-gray-800 rounded-md"
        ><Upload className="size-4" /></button>
      </div>
    </form>
  </>
}


export default ActiveUser;