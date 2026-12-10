import React from "react";
import "./App.css";

// Header function
function Header() {
  return (
    <header className="header">
      <h1>My Website</h1>
      <nav>
        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
      </nav>
    </header>
  );
}

// Content function
function Content() {
  return (
    <main className="content">
      <h2>Welcome to My Website</h2>
      <p>
        This is the main content of the website.
      </p>
      <button>Click Me</button>
    </main>
  );
}

// Footer function
function Footer() {
  return (
    <footer className="footer">
      <p>© 2026 My Website. All rights reserved.</p>
    </footer>
  );
}

// Main App function
function App() {
  return (
    <div>
      <Header />
      <Content />
      <Footer />
    </div>
  );
}

export default App;