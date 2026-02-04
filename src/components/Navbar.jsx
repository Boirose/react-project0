function Navbar() {
  return (
    <nav className="fixed left-4 top-1/2 -translate-y-1/2 z-50">
      <ul className="flex flex-col gap-4">
        <NavItem href="#home" icon="🏠" label="Home" />
        <NavItem href="#about" icon="👤" label="About" />
        <NavItem href="#experience" icon="⚙️" label="Experience" />
        <NavItem href="#projects" icon="📁" label="Projects" />
        <NavItem href="#contact" icon="✉️" label="Contact" />
      </ul>
    </nav>
  )
}

function NavItem({ href, icon, label }) {
  return (
    <li>
      <a
        href={href}
        className="
          group flex items-center gap-3
          w-12 hover:w-36
          h-12
          rounded-full
          bg-gray-800
          hover:bg-white
          text-white hover:text-black
          overflow-hidden
          transition-all duration-300 ease-in-out
          px-3
        "
      >
        <span className="text-lg">{icon}</span>
        <span
          className="
            opacity-0 group-hover:opacity-100
            whitespace-nowrap
            transition-opacity duration-200
            font-medium
          "
        >
          {label}
        </span>
      </a>
    </li>
  )
}

export default Navbar
