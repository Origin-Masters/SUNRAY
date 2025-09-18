<template>
  <main class="search-container">
    <SliceComponent
        v-for="slice in slices"
        :key="slice.id"
        :route="slice.route"
        :title="slice.title"
        :description="slice.description"
        :background-image="slice.backgroundImage"
    />
  </main>
</template>

<script setup>
import SliceComponent from '../components/SliceComponent.vue'

const slices = [
  {
    id: 1,
    route: '/sunenergy',
    title: 'Solar Energy',
    description: 'Discover the potential of solar energy.',
    backgroundImage: new URL('../assets/images/Sonnenenergie.jpg', import.meta.url).href
  },
  {
    id: 2,
    route: '/sunpath',
    title: 'Sun Path',
    description: 'Track the sun\'s path at your location.',
    backgroundImage: new URL('../assets/images/solarpath.jpg', import.meta.url).href
  },
  {
    id: 3,
    route: '/nasa',
    title: 'Gateway to outer space',
    description: 'Step through to NASA\'s portal and explore the Solar System in detail.',
    backgroundImage: new URL('../assets/images/nasa.jpg', import.meta.url).href
  }
]
</script>

<style scoped>
.search-container {
  display: flex;
  height: 100vh;
  width: 100%;
  padding: 60px 10px 10px;
  box-sizing: border-box;
}

/* Hover Effects - Diese müssen in der Parent-Komponente bleiben */
.search-container:hover :deep(.slice-link:not(:hover)) {
  flex: 0.5;
}

.search-container:hover :deep(.slice-link:not(:hover) .slice::before) {
  background-color: var(--slice-overlay-inactive-color);
}

.search-container:hover :deep(.slice-link:not(:hover) .content) {
  transform: scale(0.9);
  opacity: 0.7;
}

.search-container :deep(.slice-link:hover) {
  flex: 3;
}

.search-container :deep(.slice-link:hover .slice) {
  box-shadow: 0 0 30px var(--accent-primary-glow);
}

.search-container :deep(.slice-link:hover .slice::before) {
  background-color: var(--slice-overlay-hover-color);
}

.search-container :deep(.slice-link:hover .content) {
  transform: scale(1.05);
}

.search-container :deep(.slice-link:hover .content h2) {
  color: var(--text-accent);
}

.search-container :deep(.slice-link:hover .content p) {
  opacity: 1;
  transform: translateY(0);
  color: var(--text-light);
}

/* Responsive Adjustments */
@media (max-width: 768px) {
  .search-container {
    flex-direction: column;
    height: auto;
    padding: 80px 10px 10px;
  }

  .search-container:hover :deep(.slice-link:not(:hover)),
  .search-container :deep(.slice-link:hover) {
    flex: none;
  }

  .search-container:hover :deep(.slice-link:not(:hover) .content),
  .search-container :deep(.slice-link:hover .content) {
    transform: none;
    opacity: 1;
  }

  .search-container :deep(.slice-link:hover .slice) {
    box-shadow: 0 4px 20px var(--shadow-color);
  }

  .search-container :deep(.slice-link:hover .slice::before) {
    background-color: transparent;
  }

  .search-container :deep(.slice-link:hover .content p) {
    opacity: 1;
    transform: none;
    color: var(--text-primary);
  }

  .search-container :deep(.slice-link:hover .content h2) {
    color: var(--text-primary);
  }
}
</style>
