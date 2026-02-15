<script setup>
import { ref, computed } from 'vue';
import ModelCard from './ModelCard.vue';
import CategoryFilter from './CategoryFilter.vue';
import ecosystemData from '../data/ecosystem.json';

const activeCategory = ref('All');

const categories = [ 'All', ...new Set(ecosystemData.map(item => item.category)) ];

const filteredItems = computed(() => {
    if (activeCategory.value === 'All') {
        return ecosystemData;
    }
    return ecosystemData.filter(item => item.category === activeCategory.value);
});
</script>

<template>
    <div class="ecosystem-grid">
        <Teleport to="#navbar-filter-target">
            <CategoryFilter :categories="categories" :activeCategory="activeCategory"
                @select="activeCategory = $event" />
        </Teleport>

        <div class="grid">
            <ModelCard v-for="item in filteredItems" :key="item.id" :item="item" />
        </div>
    </div>
</template>

<style scoped>
.ecosystem-grid {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
}

.grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 16px;
}

@media (max-width: 600px) {
    .grid {
        grid-template-columns: 1fr;
        gap: 16px;
    }
}

/* Entering animation for grid items */
.grid>* {
    animation: fade-in-up 0.5s ease backwards;
}

@keyframes fade-in-up {
    from {
        opacity: 0;
        transform: translateY(20px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* Stagger animation based on index (css only approach for simplicity) */
.grid>*:nth-child(1) {
    animation-delay: 0.1s;
}

.grid>*:nth-child(2) {
    animation-delay: 0.15s;
}

.grid>*:nth-child(3) {
    animation-delay: 0.2s;
}

.grid>*:nth-child(4) {
    animation-delay: 0.25s;
}

.grid>*:nth-child(5) {
    animation-delay: 0.3s;
}

.grid>*:nth-child(6) {
    animation-delay: 0.35s;
}

.grid>*:nth-child(n+7) {
    animation-delay: 0.4s;
}
</style>
