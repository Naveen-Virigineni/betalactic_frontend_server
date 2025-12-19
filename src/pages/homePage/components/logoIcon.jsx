import logo from './images/logo.png';
const logoIcon = () =>{
  return (
    <>
       <img src={logo} alt="Acme Corp Logo" className="w-10 h-10" />
        <span className="font-bold text-xl text-[#001D3D]">Acme Corp</span>
    </>
  )
}
export default logoIcon;