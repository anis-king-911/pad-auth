import Authentication from "./authentication/authentication";

function Header() {
  return <header className="bg-white px-1 flex justify-between items-center border-2 border-slate-800 rounded-md">
    <span className="text-2xl font-black">Logo</span>
    
    <Authentication />
  </header>
}

export default Header;