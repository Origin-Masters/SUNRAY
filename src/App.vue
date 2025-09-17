<template>
  <div>
    <nav class="menu">
      <div class="logo">Sunray</div>
      <input type="checkbox" id="menu-toggle" class="menu-toggle" />
      <label for="menu-toggle" class="menu-icon">
        <span></span>
        <span></span>
        <span></span>
      </label>
      <ul class="menu-links">
        <li><router-link to="/">Home</router-link></li>
        <li><router-link to="/sunpath">Sun Path</router-link></li>
        <li><router-link to="/sunenergy">Sun Energy</router-link></li>
        <li><router-link to="/moonpath">Moon Path</router-link></li>
      </ul>
    </nav>

    <router-view />
    <ToastContainer />
  </div>
</template>

<script setup>
import ToastContainer from "./components/ToastContainer.vue";
</script>

<style>
/* ==========================================================================
   Menu (Glassmorphism)
   ========================================================================== */
.menu {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 24px;
  background-color: var(--surface-1);
  backdrop-filter: var(--backdrop-blur);
  -webkit-backdrop-filter: var(--backdrop-blur);
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;
  box-sizing: border-box;
  border: none;
  border-bottom: 1px solid var(--border-color);
  box-shadow: 0 8px 32px var(--shadow-color);
  border-radius: 0;
}

.menu .logo {
  font-size: 1.8em;
  font-weight: 700;
  letter-spacing: 1px;
  background: linear-gradient(45deg, var(--primary), var(--secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-fill-color: transparent;
  transition: filter var(--transition-fast);
}
.menu .logo:hover { filter: brightness(1.2); }

.menu-links {
  list-style: none;
  display: flex;
  margin: 0;
  padding: 0;
}
.menu-links li { margin-left: 30px; }
.menu-links li a {
  text-decoration: none;
  color: var(--text-secondary);
  font-size: 1em;
  font-weight: 500;
  transition: color var(--transition-fast);
  display: inline-block;
  position: relative;
  padding-bottom: 4px;
}
.menu-links li a::after {
  content: '';
  position: absolute;
  width: 0;
  height: 2px;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  background-color: var(--accent-primary);
  transition: width var(--transition-fast);
}
.menu-links li a:hover { color: var(--text-accent); }
.menu-links li a:hover::after { width: 100%; }

.menu-toggle, .menu-icon { display: none; }

/* ==========================================================================
   Responsive (Menu only)
   ========================================================================== */
@media (max-width: 768px) {
  body, html { overflow-y: auto; }

  .menu {
    padding: 25px 20px;
    top: 0;
    width: 100%;
    border-radius: 0;
  }
  .menu-icon {
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    width: 40px;
    height: 25px;
    cursor: pointer;
    z-index: 1002;
  }
  .menu-icon span {
    display: block;
    width: 100%;
    height: 3px;
    background-color: var(--text-primary);
    border-radius: 3px;
    transition: all 0.3s cubic-bezier(0.68, -0.55, 0.27, 1.55);
  }
  .menu-toggle { display: none; }

  .menu-links {
    position: fixed;
    top: 0;
    right: 0;
    width: 100%;
    height: 100vh;
    background-color: var(--background-dark);
    flex-direction: column;
    justify-content: center;
    align-items: center;
    transform: translateX(100%);
    transition: transform 0.4s ease-in-out;
  }
  .menu-links li {
    margin: 40px 0;
    transform: translateX(50px);
    opacity: 0;
    transition: transform 0.4s ease, opacity 0.4s ease;
  }
  .menu-links li a { font-size: 2.2em; }

  .menu-toggle:checked ~ .menu-links { transform: translateX(0); }
  .menu-toggle:checked ~ .menu-links li {
    transform: translateX(0);
    opacity: 1;
    transition-delay: 0.2s;
  }
  .menu-toggle:checked ~ .menu-icon span:nth-child(1) { transform: rotate(45deg) translate(5px, 6px); }
  .menu-toggle:checked ~ .menu-icon span:nth-child(2) { opacity: 0; }
  .menu-toggle:checked ~ .menu-icon span:nth-child(3) { transform: rotate(-45deg) translate(5px, -6px); }
}
</style>

