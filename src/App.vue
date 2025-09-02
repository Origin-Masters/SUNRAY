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
      </ul>
    </nav>

    <router-view />
  </div>
</template>

<script setup>
</script>

<style>

@import "./menu/style.css";
</style>
