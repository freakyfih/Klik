import type { CSSProperties } from "react";

export default function Navbar() {
  return (
    <nav
      aria-label="breadcrumb"
      style={{"--pico-nav-breadcrumb-divider": ' '} as CSSProperties}
    >
      <ul>
        <li><a href="/settings">Settings</a></li>
        <li><a href="/campaigns">Campaigns</a></li>
        <li><a href="/">Dashboard</a></li>
        <li><a href="/notifications">Notifications</a></li>
      </ul>
    </nav>
  );
}
