<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { LayoutGrid, Network, Github } from 'lucide-vue-next';

const route = useRoute();
const isGraph = computed(() => route.path === '/');
</script>

<template>
  <div class="app-container">
    <nav class="top-nav">
      <div id="navbar-filter-target"></div>
      <!-- If we are on Graph ('/'), go to Grid ('/grid'). Else go to Graph ('/') -->
      <router-link :to="isGraph ? '/grid' : '/'" class="toggle-btn" :class="{ 'is-graph': isGraph }">
        <div class="toggle-slider"></div>
        <span class="toggle-option" :class="{ active: !isGraph }">
          <LayoutGrid size="16" />
        </span>
        <span class="toggle-option" :class="{ active: isGraph }">
          <Network size="16" />
        </span>
      </router-link>
    </nav>

    <main>
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <footer class="footer">
      <p>created by ronikiko</p>
      <a href="https://github.com/ronikiko/google-ai-ecosystem" target="_blank" rel="noopener noreferrer"
        class="github-link">
        <Github size="20" />
      </a>
    </footer>
  </div>
</template>

<style scoped>
.app-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.top-nav {
  display: flex;
  justify-content: flex-end;
  /* Align items to the right */
  align-items: center;
  gap: 16px;
  /* Space between filter and toggle */
  padding: 20px 24px;
  /* background: rgba(30, 30, 40, 0.8); */
  background: transparent;
  backdrop-filter: blur(10px);
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}


.toggle-btn {
  display: flex;
  align-items: center;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 100px;
  padding: 4px;
  text-decoration: none;
  position: relative;
  width: 160px;
  height: 36px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.toggle-btn:hover {
  border-color: var(--color-text-dim);
}

.toggle-option {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--color-text-dim);
  z-index: 2;
  transition: color 0.3s ease;
}

.toggle-option.active {
  color: var(--color-text);
}

.toggle-slider {
  position: absolute;
  top: 4px;
  left: 4px;
  width: calc(50% - 4px);
  height: calc(100% - 8px);
  background: var(--color-surface-hover);
  border-radius: 100px;
  transition: transform 0.3s cubic-bezier(0.4, 0.0, 0.2, 1);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  z-index: 1;
}

.toggle-btn.is-graph .toggle-slider {
  transform: translateX(100%);
}

.footer {
  text-align: center;
  padding: 20px;
  color: var(--color-text-dim);
  margin-top: auto;
  font-size: 0.9rem;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
}

.footer p {
  margin: 0;
}

.github-link {
  color: var(--color-text-dim);
  transition: color 0.2s ease;
  display: flex;
  align-items: center;
}

.github-link:hover {
  color: var(--color-text);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
