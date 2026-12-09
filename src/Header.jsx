import React from "react";
import "./header.css";

const androidApk =
  "https://expo.dev/artifacts/eas/qYgC-PRM0w8WLm4tpCNb7zRvp6IDUGDx4ewFtmNRkSc.apk";

function Header() {
  return (
    <header className="site-header">
      <a className="site-brand" href="/" aria-label="Househelp.ng home">
        <img src="/android-chrome-192x192.png" alt="" />
        <span>
          Househelp<span className="site-brand-dot">.ng</span>
        </span>
      </a>
      <span id="logo-logo" className="site-legacy-logo" aria-hidden="true" />
      <nav className="site-nav" aria-label="Main navigation">
        <a href="/request">Find help</a>
        <a href="/Signup">Find work</a>
        <a href="/Login">Log in</a>
        <a className="site-nav-download" href={androidApk} download>
          Get the app <span aria-hidden="true">&#8595;</span>
        </a>
      </nav>
    </header>
  );
}

export default Header;
