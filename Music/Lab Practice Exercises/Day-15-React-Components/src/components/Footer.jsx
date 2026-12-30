import React from 'react';

function Footer() {
  return (
    <footer className="site-footer">
      <p>
        &copy; {new Date().getFullYear()} Student Management System &bull; Built with React 18 &amp; Vite
      </p>
    </footer>
  );
}

export default Footer;
