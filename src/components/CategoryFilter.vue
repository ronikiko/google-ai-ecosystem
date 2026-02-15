<script setup>
defineProps({
    categories: {
        type: Array,
        required: true
    },
    activeCategory: {
        type: String,
        required: true
    }
});

defineEmits([ 'select' ]);
</script>

<template>
    <div class="filter-container">
        <div class="select-wrapper">
            <select :value="activeCategory" @change="$emit('select', $event.target.value)" class="category-select">
                <option v-for="category in categories" :key="category" :value="category">
                    {{ category }}
                </option>
            </select>
            <div class="select-arrow">
                <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 1L5 5L9 1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"
                        stroke-linejoin="round" />
                </svg>
            </div>
        </div>
    </div>
</template>

<style scoped>
.filter-container {
    display: flex;
    justify-content: flex-start;
    /* Align left */
    padding: 0;
}

.select-wrapper {
    position: relative;
    width: 200px;
}

.category-select {
    appearance: none;
    -webkit-appearance: none;
    width: 100%;
    background: rgba(30, 30, 40, 0.8);
    border: 1px solid var(--color-border);
    color: var(--color-text);
    padding: 12px 16px;
    padding-right: 40px;
    border-radius: 12px;
    font-size: 0.95rem;
    font-family: var(--font-sans);
    cursor: pointer;
    transition: all 0.2s ease;
    backdrop-filter: blur(10px);
}

.category-select:hover {
    border-color: var(--color-text-dim);
    background: rgba(40, 40, 55, 0.9);
}

.category-select:focus {
    outline: none;
    border-color: var(--google-blue);
    box-shadow: 0 0 0 2px rgba(66, 133, 244, 0.2);
}

.select-arrow {
    position: absolute;
    right: 16px;
    top: 50%;
    transform: translateY(-50%);
    pointer-events: none;
    color: var(--color-text-dim);
    display: flex;
}
</style>
