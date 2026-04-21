import Link from "./Link";
function Navbar() {
  const links = [
    {url: "#main", ph: "First"},
    {url: "#second", ph: "Second"},
    {url: "#third", ph: "Third"}
  ];
  return <nav className="shadow-2xl shadow-white sticky top-0 left-0 flex bg-black w-dvw items-center text-white border-b-2 h-[10dvh] border-white">
    <ul className="w-full h-8 flex flex-row justify-around items-center">
      {links.map((link,index) => { return <li key={index}><Link{...link}></Link></li>})}
    </ul>
  </nav>
    
}

export default Navbar;
