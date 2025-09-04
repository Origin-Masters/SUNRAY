<template>
  <main class="search-container">
    <router-link to="/sunenergy" class="slice-link">
      <div class="slice" id="slice1">
        <div class="content">
          <h2>Solar Energy</h2>
          <p>Discover the potential of solar energy.</p>
        </div>
      </div>
    </router-link>

    <router-link to="/sunpath" class="slice-link">
      <div class="slice" id="slice2">
        <div class="content">
          <h2>Sun Path</h2>
          <p>Track the sun's path at your location.</p>
        </div>
      </div>
    </router-link>

    <router-link to="/landscapes" class="slice-link">
      <div class="slice" id="slice3">
        <div class="content">
          <h2>Landscapes</h2>
          <p>Explore breathtaking, sunlit landscapes.</p>
        </div>
      </div>
    </router-link>
  </main>
</template>

<script setup>
</script>

<style>
/* ==========================================================================
   Slice Section (Search Container & Slices)
   ========================================================================== */

.search-container {
  display: flex;
  height: 100vh;
  width: 100%;
  padding: 60px 10px 10px; /* Platz für Menü */
  box-sizing: border-box;
}

.slice-link {
  flex: 1;
  text-decoration: none;
  color: inherit;
  display: flex;
  margin: 0 5px;
  border-radius: var(--border-radius);
  overflow: hidden;
  transition: flex var(--transition-slow);
}

.slice {
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  box-shadow: 0 4px 20px var(--shadow-color);
  transition: transform 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
}

#slice1 { background-image: url('../assets/images/Sonnenenergie.jpg'); }
#slice2 { background-image: url('../assets/images/solarpath.jpg'); }
#slice3 { background-image: url('https://images.unsplash.com/photo-1470770841072-f978cf4d019e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90oy1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80'); }

.slice::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 40%);
  transition: background-color var(--transition-slow);
  z-index: 1;
}

.slice .content {
  position: relative;
  z-index: 2;
  padding: 20px;
  transition: transform var(--transition-slow), opacity var(--transition-slow);
  width: 100%;
}

.slice .content h2 {
  font-size: 2.5em;
  margin-bottom: 5px;
  text-shadow: 0 2px 10px rgba(0,0,0,0.8);
  font-weight: 700;
  color: var(--text-primary);
  transition: color 0.5s ease-in-out 0.2s;
}

.slice .content p {
  font-size: 1.1em;
  text-shadow: 0 1px 8px rgba(0,0,0,0.7);
  font-weight: 400;
  opacity: 0;
  transform: translateY(20px);
  color: var(--text-primary);
  transition: opacity 0.4s ease 0.2s, transform 0.4s ease 0.2s, color 0.4s ease 0.2s;
}

/* Hover Effects */
.search-container:hover .slice-link:not(:hover) { flex: 0.5; }
.search-container:hover .slice-link:not(:hover) .slice::before { background-color: var(--slice-overlay-inactive-color); }
.search-container:hover .slice-link:not(:hover) .content { transform: scale(0.9); opacity: 0.7; }

.slice-link:hover { flex: 3; }
.slice-link:hover .slice { box-shadow: 0 0 30px var(--accent-primary-glow); }
.slice-link:hover .slice::before { background-color: var(--slice-overlay-hover-color); }
.slice-link:hover .content { transform: scale(1.05); }
.slice-link:hover .content h2 { color: var(--text-accent); }
.slice-link:hover .content p {
  opacity: 1;
  transform: translateY(0);
  color: var(--text-light);
}

/* ==========================================================================
   Responsive Adjustments for Slices
   ========================================================================== */
@media (max-width: 768px) {
  .search-container {
    flex-direction: column;
    height: auto;
    padding: 80px 10px 10px;
  }
  .slice-link {
    flex: none;
    width: 100%;
    height: 30vh;
    margin: 8px 0;
    transition: none;
  }
  .slice .content p {
    opacity: 1;
    transform: translateY(0);
    transition: none;
  }
  .slice .content h2 { font-size: 2em; }
  .slice .content p { font-size: 1em; }

  .search-container:hover .slice-link:not(:hover),
  .slice-link:hover {
    flex: none;
  }
  .search-container:hover .slice-link:not(:hover) .content,
  .slice-link:hover .content {
    transform: none;
    opacity: 1;
  }
  .slice-link:hover .slice {
    box-shadow: 0 4px 20px var(--shadow-color);
  }
  .slice-link:hover .slice::before {
    background-color: transparent;
  }
  .slice-link:hover .content p {
    opacity: 1;
    transform: none;
    color: var(--text-primary);
  }
  .slice-link:hover .content h2 {
    color: var(--text-primary);
  }
}

@media (max-width: 480px) {
  .slice-link { height: 25vh; }
  .slice .content h2 { font-size: 1.6em; }
  .slice .content p { font-size: 0.9em; }
}

</style>
