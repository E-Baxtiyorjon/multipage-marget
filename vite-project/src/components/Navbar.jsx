
import '../App.css'
function Navbar() {
  return (
    <>
      <div className="navbar">
        <div className="logo">
          <img src="/logo.png" alt="Logo" className="logo" />
        </div>
        <div className="menu">
          <ul>
            <li><a href="#">Bosh sahifa</a></li>
            <span></span>
            <li><a href="#">Katalog</a></li>
            <span></span>
            <li><a href="#">Aksiyalar</a></li>
            <span></span>
            <li><a href="#">Biz haqimizda</a></li>
            <span></span>

            <li><a href="#">Aloqa</a></li>
          </ul>
        </div>
      </div>
    </>
  )
}

export default Navbar   



