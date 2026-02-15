<script setup>
import { computed } from 'vue';
import {
    Zap, ZapOff, Brain, Sparkles, Box, Video, Film, PlayCircle,
    Layout, Image, Banana, Terminal, Code, GitBranch, Cpu,
    Network, Search, BookOpen, PenTool, ArrowUpRight
} from 'lucide-vue-next';

const props = defineProps({
    item: {
        type: Object,
        required: true
    }
});

const icons = {
    Zap, ZapOff, Brain, Sparkles, Box, Video, Film, PlayCircle,
    Layout, Image, Banana, Terminal, Code, GitBranch, Cpu,
    Network, Search, BookOpen, PenTool, ArrowUpRight
};

const iconComponent = computed(() => icons[ props.item.icon ] || Box);

const cardColor = computed(() => {
    switch (props.item.category) {
        case 'Design': return '#8B7500'; // Dark Gold/Olive
        case 'Video': return '#8AB4F8'; // Light Blue
        case 'Coding': return '#3C4043'; // Dark Grey/Blue
        case 'AI Agents': return '#451D56'; // Deep Purple
        case 'Research': return '#9A655F'; // Muted Red/Brown
        case 'Models': return '#212121'; // Dark
        default: return '#2D2E32';
    }
});

const textColor = computed(() => {
    // Mostly dark text on light backgrounds (Like Video), light text on dark (Design, Coding)
    switch (props.item.category) {
        case 'Video': return '#000000';
        default: return '#FFFFFF';
    }
});
</script>

<template>
    <component :is="item.link ? 'a' : 'div'" :href="item.link" :target="item.link ? '_blank' : undefined"
        :rel="item.link ? 'noopener noreferrer' : undefined" class="model-card"
        :style="{ backgroundColor: cardColor, color: textColor }">

        <!-- Top Section: Visual / Icon -->
        <div class="card-visual">
            <!-- Huge Watermark Icon -->
            <component :is="iconComponent" class="watermark-icon" stroke-width="1" />

        </div>

        <!-- Middle Section: Content -->
        <div class="card-content">
            <div class="card-meta">
                <span class="category-label">{{ item.category }}</span>
            </div>
            <h3 class="name">{{ item.name }}</h3>
            <p class="description">{{ item.description }}</p>
        </div>

        <!-- Bottom Section: Action -->
        <div class="card-action">
            <div class="launch-pill" :class="{ 'has-link': item.link }">
                <span>LAUNCH {{ item.name.toUpperCase() }}</span>
                <component :is="icons.ArrowUpRight" size="14" v-if="item.link" />
            </div>
        </div>

    </component>
</template>

<style scoped>
.model-card {
    text-decoration: none;
    border-radius: 12px;
    padding: 32px;
    position: relative;
    overflow: hidden;
    transition: transform 0.4s cubic-bezier(0.25, 1, 0.5, 1);
    cursor: pointer;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    /* Push content to bottom */
    min-height: 480px;
    /* Tall aspect ratio */
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

.model-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.2);
}

.card-visual {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
    pointer-events: none;
    z-index: 0;
}

.watermark-icon {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 140px;
    height: 140px;
    opacity: 0.12;
    transform: translate(-50%, -50%);
    transition: transform 0.5s ease, opacity 0.3s ease;
}

.model-card:hover .watermark-icon {
    transform: translate(-50%, -50%) scale(1.1);
    opacity: 0.2;
}

@media (min-width: 1024px) {
    .watermark-icon {
        width: 240px;
        height: 240px;
    }
}


.card-content {
    margin-bottom: 32px;
    position: relative;
    z-index: 1;
}

.card-meta {
    display: flex;
    justify-content: space-between;
    font-family: var(--font-mono);
    /* Tech feel */
    font-size: 0.70rem;
    font-weight: 400;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    opacity: 0.6;
    margin-bottom: 16px;
    border-top: 1px solid currentColor;
    padding-top: 16px;
    width: 100%;
    /* Full width line */
}

.name {
    margin: 0 0 12px 0;
    font-family: var(--font-serif);
    font-size: 3.5rem;
    /* Larger serif title */
    font-weight: 400;
    line-height: 0.95;
    letter-spacing: -0.03em;
}

.description {
    margin: 0;
    font-size: 1rem;
    opacity: 0.8;
    line-height: 1.5;
    max-width: 90%;
}

.card-action {
    margin-top: auto;
}

.launch-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: rgba(0, 0, 0, 0.2);
    /* Semi-transparent dark pill */
    padding: 12px 20px;
    border-radius: 100px;
    font-family: var(--font-mono);
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 1px;
    transition: background 0.3s ease;
}

.model-card:hover .launch-pill.has-link {
    background: rgba(0, 0, 0, 0.4);
}
</style>
