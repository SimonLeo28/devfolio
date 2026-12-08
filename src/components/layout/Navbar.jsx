import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const navItems = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: "smooth",
      });
    } else {
      navigate("/", { state: { scrollTo: targetId } });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const showSolidBg = isScrolled || location.pathname !== "/";

  return (
    <div
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        showSolidBg ? "bg-black shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-screen-xl mx-auto flex items-center justify-between p-4">
        <Link to="/" className="text-white text-xl font-bold">
          Dev Profile
        </Link>

        <ul className="hidden md:flex items-center space-x-8 text-white font-medium">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className="hover:text-gray-400 transition-colors"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="md:hidden text-white cursor-pointer">
          <button
            onClick={() => alert("Implement mobile menu toggle here")}
            className="text-white font-medium"
          >
            
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
