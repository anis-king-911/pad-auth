import { useState } from "react";
import Dialog from "../dialog";
import useForms from "@/utils/useForms";

function UnActiveUser() {
  const [getSignState, setSignState] = useState(false);
  const [getActiveForm, setActiveForm] = useState(0);
  const setForm = (formIndex) => setActiveForm(formIndex);

  return <>
    <button
      type="button"
      className="font-black"
      onClick={event => setSignState(prev => !prev)}
    >Sign In</button>

    <Dialog isOpen={getSignState} setClose={setSignState}>
      {getActiveForm === 0 && <SignUpForm setSign={setForm} />}
      {getActiveForm === 1 && <SignInForm setSign={setForm} />}
      {getActiveForm === 2 && <ForgotPasswordForm setSign={setForm} />}
    </Dialog>
  </>
}

function SignUpForm({ setSign }) {
  function HandleSignUp(event) {
    event.preventDefault();
    const form = event.target;
    const data = useForms(form);

    console.log(data);
  }

  return <form
    autoComplete="off"
    className="grid gap-1"
    onSubmit={HandleSignUp}
  >
    <h3 className="font-black text-center text-2xl">Sign Up Form</h3>
    <div className="grid gap-0.5">
      <label
        htmlFor="name"
        className="ml-4 text-sm"
      >User Name</label>
      <input
        id="name"
        type="name"
        name="name"
        placeholder="name..."
        className="px-1 py-0.5 border-2 border-slate-800 rounded-md"
      />
    </div>
    <div className="grid gap-0.5">
      <label
        htmlFor="email"
        className="ml-4 text-sm"
      >Email</label>
      <input
        id="email"
        type="email"
        name="email"
        placeholder="email..."
        className="px-1 py-0.5 border-2 border-slate-800 rounded-md"
      />
    </div>
    <div className="grid gap-0.5">
      <label
        htmlFor="password"
        className="ml-4 text-sm"
      >Password</label>
      <input
        id="password"
        type="password"
        name="password"
        placeholder="password..."
        className="px-1 py-0.5 border-2 border-slate-800 rounded-md"
      />
    </div>

    <button
      type="submit"
      className="bg-black text-white px-1 py-0.5 border-2 border-slate-800 rounded-md"
    >Sign Up</button>
    <p className="text-center mt-4">
      I already have an account <button type="button" className="underline" onClick={() => setSign(1)}>Sign In</button>
    </p>
    <p className="text-center">
      I forgot my password <button type="button" className="underline" onClick={() => setSign(2)}>Send Me Reset Link</button>
    </p>
  </form>
}

function SignInForm({ setSign }) {
  function HandleSignIn(event) {
    event.preventDefault();
    const form = event.target;
    const data = useForms(form);

    console.log(data);
  }

  return <form
    autoComplete="off"
    className="grid gap-1"
    onSubmit={HandleSignIn}
  >
    <h3 className="font-black text-center text-2xl">Sign In Form</h3>
    <div className="grid gap-0.5">
      <label
        htmlFor="email"
        className="ml-4 text-sm"
      >Email</label>
      <input
        id="email"
        type="email"
        name="email"
        placeholder="email..."
        className="px-1 py-0.5 border-2 border-slate-800 rounded-md"
      />
    </div>
    <div className="grid gap-0.5">
      <label
        htmlFor="password"
        className="ml-4 text-sm"
      >Password</label>
      <input
        id="password"
        type="password"
        name="password"
        placeholder="password..."
        className="px-1 py-0.5 border-2 border-slate-800 rounded-md"
      />
    </div>

    <button
      type="submit"
      className="bg-black text-white px-1 py-0.5 border-2 border-slate-800 rounded-md"
    >Sign In</button>
    <p className="text-center mt-4">
      I don't have an account <button type="button" className="underline" onClick={() => setSign(0)}>Sign Me Up</button>
    </p>
    <p className="text-center">
      I forgot my password <button type="button" className="underline" onClick={() => setSign(2)}>Send Me Reset Link</button>
    </p>
  </form>
}

function ForgotPasswordForm({ setSign }) {
  function HandleForgotPassword(event) {
    event.preventDefault();
    const form = event.target;
    const data = useForms(form);

    console.log(data);
  }

  return <form
    autoComplete="off"
    className="grid gap-1"
    onSubmit={HandleForgotPassword}
  >
    <h3 className="font-black text-center text-2xl">Forgot Password</h3>
    <div className="grid gap-0.5">
      <label
        htmlFor="email"
        className="ml-4 text-sm"
      >Email</label>
      <input
        id="email"
        type="email"
        name="email"
        placeholder="email..."
        className="px-1 py-0.5 border-2 border-slate-800 rounded-md"
      />
    </div>

    <button
      type="submit"
      className="bg-black text-white px-1 py-0.5 border-2 border-slate-800 rounded-md"
    >Send Link</button>
    <p className="text-center mt-4">
      I remembered my password <button type="button" className="underline" onClick={() => setSign(1)}>Sign In</button>
    </p>
  </form>
}

export default UnActiveUser;