import { NavLink } from "react-router";

// NavBar Component
const NavBar = () => {
  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/mailboxes', label: 'Mailboxes' },
    { path: '/new-mailbox', label: 'New Mailbox' }
  ];

  return (
    <nav>
      <div>
        {navLinks.map(link => (
          <NavLink to={link.path}
            key={link.path}
          >
            {link.label}
            </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default NavBar;