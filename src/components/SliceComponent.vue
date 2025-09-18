<template>
  <router-link :to="route" class="slice-link">
    <div class="slice" :style="{ backgroundImage: `url(${backgroundImage})` }">
      <div class="content">
        <h2>{{ title }}</h2>
        <p>{{ description }}</p>
      </div>
    </div>
  </router-link>
</template>

<script setup>
defineProps({
  route: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  backgroundImage: {
    type: String,
    required: true
  }
})
</script>

<style scoped>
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

/* Responsive Adjustments */
@media (max-width: 768px) {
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
}

@media (max-width: 480px) {
  .slice .content h2 { font-size: 1.6em; }
  .slice .content p { font-size: 0.9em; }
}
</style>
