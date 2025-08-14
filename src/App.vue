<!-- src/App.vue -->
<script setup>
// You can add your JavaScript logic here in the future
</script>

<template>
  <nav class="menu">
    <div class="logo">Sunray</div>
    <input type="checkbox" id="menu-toggle" class="menu-toggle" />
    <label for="menu-toggle" class="menu-icon">
      <span></span>
      <span></span>
      <span></span>
    </label>
    <ul class="menu-links">
      <li><a href="/">Home</a></li>
      <li><a href="./sunposition/sunpath.html">Sun Path</a></li>
      <li><a href="./sunenergy/sunenergy.html">Sun Energy</a></li>
    </ul>
  </nav>

  <main class="search-container">
    <a href="./sunenergy/sunenergy.html" class="slice-link">
      <div class="slice" id="slice1">
        <div class="content">
          <h2>Solar Energy</h2>
          <p>Discover the potential of solar energy.</p>
        </div>
      </div>
    </a>
    <a href="./sunposition/sunpath.html" class="slice-link">
      <div class="slice" id="slice2">
        <div class="content">
          <h2>Sun Path</h2>
          <p>Track the sun's path at your location.</p>
        </div>
      </div>
    </a>
    <a href="#" class="slice-link">
      <div class="slice" id="slice3">
        <div class="content">
          <h2>Landscapes</h2>
          <p>Explore breathtaking, sunlit landscapes.</p>
        </div>
      </div>
    </a>
  </main>
</template>

<style scoped>
/* You can add component-specific styles here */
</style>