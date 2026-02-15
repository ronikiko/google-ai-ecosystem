<script setup>
import { ref, computed, onMounted, onUnmounted, reactive } from 'vue';
import ecosystemData from '../data/ecosystem.json';
import {
    Zap, ZapOff, Brain, Sparkles, Box, Video, Film, PlayCircle,
    Layout, Image, Banana, Terminal, Code, GitBranch, Cpu,
    Network, Search, BookOpen, PenTool, ArrowUpRight
} from 'lucide-vue-next';

// --- Data Preparation ---
const categories = [ ...new Set(ecosystemData.map(d => d.category)) ];

// Icons map (same as ModelCard)
const icons = {
    Zap, ZapOff, Brain, Sparkles, Box, Video, Film, PlayCircle,
    Layout, Image, Banana, Terminal, Code, GitBranch, Cpu,
    Network, Search, BookOpen, PenTool, ArrowUpRight
};

// Colors map
const categoryColors = {
    'Models': 'var(--google-blue)',
    'Video': 'var(--google-red)',
    'Design': 'var(--google-yellow)',
    'Coding': 'var(--google-green)',
    'AI Agents': '#8AB4F8',
    'Research': '#F28B82'
};

// --- Layout Logic ---
const containerRef = ref(null);
const width = ref(1000);
const height = ref(800);
const centerX = computed(() => width.value / 2);
const centerY = computed(() => height.value / 2);

const selectedNode = ref(null);

// Calculate positions
const graphData = computed(() => {
    const nodes = [];
    const links = [];

    const minDim = Math.min(width.value, height.value);
    const isMobile = width.value < 768;

    if (isMobile) {
        // --- Mobile Tree Layout ---
        const startX = 40;
        const startY = 0; // Reduced from 40 to bring it closer to header
        const indentX = 30; // Indentation for each level
        const rowHeight = 60;
        const categoryGap = 20;

        let currentY = startY;

        // 1. Central Node (Google)
        const centerNode = {
            id: 'center',
            type: 'center',
            x: startX,
            y: currentY,
            label: 'Google AI'
        };
        nodes.push(centerNode);
        currentY += rowHeight + 10;

        // 2. Categories & Items
        categories.forEach((cat) => {
            // Category Node
            const catNode = {
                id: `cat-${cat}`,
                type: 'category',
                label: cat,
                color: categoryColors[ cat ],
                x: startX + indentX,
                y: currentY,
                isMobile: true
            };
            nodes.push(catNode);
            // Link Center -> Category (Orthogonal/Curved)
            links.push({
                source: centerNode,
                target: catNode,
                color: categoryColors[ cat ],
                type: 'tree'
            });

            currentY += rowHeight;

            // Items
            const items = ecosystemData.filter(d => d.category === cat);
            items.forEach((item) => {
                const itemNode = {
                    id: item.id,
                    type: 'item',
                    data: item,
                    x: startX + indentX * 2.5,
                    y: currentY,
                    color: categoryColors[ cat ],
                    isMobile: true
                };
                nodes.push(itemNode);
                // Link Category -> Item
                links.push({
                    source: catNode,
                    target: itemNode,
                    color: categoryColors[ cat ],
                    type: 'tree'
                });

                currentY += rowHeight - 10; // Slightly tighter packing for items
            });

            currentY += categoryGap; // Gap between categories
        });

        // Update container height to fit content
        if (containerRef.value) {
            // We can't directly mutate height ref inside computed, but we can return it 
            // effectively by relying on the resize handler, or sets it here if we must.
            // Better pattern: Update height in watcher or secondary effect, but for now 
            // let's ensure the SVG can handle it. 
            // Actually, we'll update the height ref in a watcher or modify logic.
            // For simplicity in this SFC, we can just let it overflow or set style.
        }

    } else {
        // --- Desktop Radial Layout ---
        const catRadius = minDim * 0.22;
        const itemRadius = minDim * 0.40;

        // Central Node (Google)
        const centerNode = { id: 'center', type: 'center', x: centerX.value, y: centerY.value, label: 'Google AI' };
        nodes.push(centerNode);

        // Categories
        categories.forEach((cat, i) => {
            const angle = (i / categories.length) * 2 * Math.PI - Math.PI / 2;
            const x = centerX.value + Math.cos(angle) * catRadius;
            const y = centerY.value + Math.sin(angle) * catRadius;

            const catNode = {
                id: `cat-${cat}`,
                type: 'category',
                label: cat,
                color: categoryColors[ cat ],
                x, y,
                angle
            };
            nodes.push(catNode);
            links.push({ source: centerNode, target: catNode, color: categoryColors[ cat ], type: 'radial' });

            // Items
            const items = ecosystemData.filter(d => d.category === cat);
            const anglePerItem = 0.15;

            items.forEach((item, j) => {
                const startAngle = catNode.angle - ((items.length - 1) * anglePerItem) / 2;
                const itemAngle = startAngle + j * anglePerItem;

                const ix = centerX.value + Math.cos(itemAngle) * itemRadius;
                const iy = centerY.value + Math.sin(itemAngle) * itemRadius;

                const itemNode = {
                    id: item.id,
                    type: 'item',
                    data: item,
                    x: ix, y: iy,
                    color: categoryColors[ cat ]
                };
                nodes.push(itemNode);
                links.push({ source: catNode, target: itemNode, color: categoryColors[ cat ], type: 'radial' });
            });
        });
    }

    return { nodes, links, isMobile };
});

const updateDimensions = () => {
    if (containerRef.value) {
        width.value = containerRef.value.offsetWidth;
        // On mobile, height needs to be dynamic based on content roughly
        // We calculate it based on data count if isMobile
        const isMobile = width.value < 768;
        if (isMobile) {
            // Approx: (Categories + Items) * 60px + buffer
            const count = ecosystemData.length + categories.length + 1;
            height.value = count * 60 + 200;
        } else {
            height.value = Math.max(800, window.innerHeight - 150);
        }
    }
};


// --- Visual Polish (Particles & Parallax) ---
const particleCanvas = ref(null);
const particles = ref([]);
let animationFrameId = null;

const mouseObj = reactive({ x: 0, y: 0 });
const containerTilt = computed(() => {
    // Calculate tilt based on mouse position relative to center
    // Max tilt: 5 degrees
    const maxTilt = 5;
    const rx = ((mouseObj.y - centerY.value) / height.value) * -maxTilt; // Rotate X (up/down)
    const ry = ((mouseObj.x - centerX.value) / width.value) * maxTilt;  // Rotate Y (left/right)
    return {
        transform: `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`
    };
});

const handleMouseMove = (e) => {
    if (!containerRef.value) return;
    const rect = containerRef.value.getBoundingClientRect();
    mouseObj.x = e.clientX - rect.left;
    mouseObj.y = e.clientY - rect.top;
};

// Particle System
class Particle {
    constructor(w, h) {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.size = Math.random() * 2 + 0.5; // 0.5 to 2.5px
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random() * 0.5 + 0.1;
    }

    update(w, h) {
        this.x += this.speedX;
        this.y += this.speedY;

        // Wrap around
        if (this.x < 0) this.x = w;
        if (this.x > w) this.x = 0;
        if (this.y < 0) this.y = h;
        if (this.y > h) this.y = 0;
    }

    draw(ctx) {
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

const initParticles = () => {
    if (!particleCanvas.value) return;
    const ctx = particleCanvas.value.getContext('2d');
    const w = width.value;
    const h = height.value;
    particleCanvas.value.width = w;
    particleCanvas.value.height = h;

    // Create particles
    particles.value = Array.from({ length: 50 }, () => new Particle(w, h));

    const animate = () => {
        ctx.clearRect(0, 0, w, h);
        particles.value.forEach(p => {
            p.update(w, h);
            p.draw(ctx);
        });
        animationFrameId = requestAnimationFrame(animate);
    };
    animate();
};

onMounted(() => {
    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    initParticles();
});

onUnmounted(() => {
    window.removeEventListener('resize', updateDimensions);
    if (animationFrameId) cancelAnimationFrame(animationFrameId);
});

const handleNodeHover = (node) => {
    selectedNode.value = node;
};

</script>

<template>
    <div class="graph-container" ref="containerRef" :style="{ height: height + 'px' }" @mousemove="handleMouseMove">

        <!-- Background Particles -->
        <canvas ref="particleCanvas" class="particle-layer"></canvas>

        <!-- 3D Content Wrapper -->
        <div class="graph-content-wrapper" :style="containerTilt">
            <!-- SVG Layer for connections -->
            <svg :width="width" :height="height" class="connections-layer">
                <template v-for="(link, i) in graphData.links" :key="i">
                    <!-- Radial Straight Lines -->
                    <line v-if="link.type !== 'tree'" :x1="link.source.x" :y1="link.source.y" :x2="link.target.x"
                        :y2="link.target.y" :stroke="link.color" stroke-width="2" class="connection-line" />

                    <!-- Tree Elbow Connectors -->
                    <path v-else
                        :d="`M ${link.source.x} ${link.source.y} L ${link.source.x} ${link.target.y} L ${link.target.x} ${link.target.y}`"
                        fill="none" :stroke="link.color" stroke-width="2" class="connection-line" />
                </template>
            </svg>

            <!-- HTML Layer for Nodes -->
            <div v-for="(node, i) in graphData.nodes" :key="node.id" class="node"
                :class="[ node.type, { 'mobile-node': node.isMobile } ]" :style="{
                    left: `${node.x}px`,
                    top: `${node.y}px`,
                    '--node-color': node.color || '#fff',
                    animationDelay: `${i * 0.1}s`
                }" @mouseenter="handleNodeHover(node)" @mouseleave="handleNodeHover(null)">

                <!-- Center Node -->
                <div v-if="node.type === 'center'" class="center-content">
                    <span class="g-logo">G</span>
                    <span v-if="node.isMobile" class="center-label">Google AI</span>
                </div>

                <!-- Category Node -->
                <div v-else-if="node.type === 'category'" class="cat-content">
                    {{ node.label }}
                </div>

                <!-- Item Node -->
                <a v-else :href="node.data.link" target="_blank" class="item-content" rel="noopener noreferrer">
                    <component :is="icons[ node.data.icon ] || icons.Box" size="20" class="item-icon" />
                    <span v-if="node.isMobile" class="item-label-mobile">{{ node.data.name }}</span>

                    <div class="tooltip">
                        <strong>{{ node.data.name }}</strong>
                        <p>{{ node.data.description }}</p>
                    </div>
                </a>
            </div>
        </div>
    </div>
</template>

<style scoped>
.graph-container {
    width: 100%;
    position: relative;
    overflow: hidden;
    background: radial-gradient(circle at center, rgba(30, 30, 40, 0.5) 0%, transparent 70%);
    perspective: 1000px;
    /* Enable 3D perspective */
}

.particle-layer {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 0;
}

.graph-content-wrapper {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    transform-style: preserve-3d;
    /* Key for 3D effect */
    transition: transform 0.1s ease-out;
    /* Smooth follow */
}

.connections-layer {
    position: absolute;
    top: 0;
    left: 0;
    pointer-events: none;
    z-index: 1;
    /* Above particles */
}

.connection-line {
    stroke-dasharray: 10 5;
    stroke-linecap: round;
    animation: flowLine 1s linear infinite;
    opacity: 0.6;
    /* Increased visibility for the flow */
}

@keyframes flowLine {
    from {
        stroke-dashoffset: 15;
    }

    to {
        stroke-dashoffset: 0;
    }
}

.node {
    position: absolute;
    transform: translate(-50%, -50%);
    transition: all 0.5s ease;
    animation: floatNode 6s ease-in-out infinite;
    /* Breathing/Floating animation */
    z-index: 5;
}

@keyframes floatNode {

    0%,
    100% {
        transform: translate(-50%, -50%) translateY(0);
    }

    50% {
        transform: translate(-50%, -50%) translateY(-10px);
    }
}

/* Center Node */
.node.center .center-content {
    width: 80px;
    height: 80px;
    background: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 0 50px rgba(66, 133, 244, 0.3);
    z-index: 10;
}

.g-logo {
    font-size: 40px;
    font-weight: bold;
    background: linear-gradient(135deg, #4285F4, #EA4335, #FBBC05, #34A853);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
}

/* Category Node */
.node.category .cat-content {
    background: var(--color-surface);
    border: 2px solid var(--node-color);
    color: var(--color-text);
    padding: 12px 24px;
    border-radius: 100px;
    font-weight: 600;
    white-space: nowrap;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
    z-index: 5;
}

/* Item Node */
.node.item .item-content {
    width: 48px;
    height: 48px;
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--node-color);
    transition: all 0.3s ease;
    cursor: pointer;
    z-index: 8;
    text-decoration: none;
}

.node.item .item-content:hover {
    background: var(--node-color);
    color: #000;
    transform: scale(1.2);
    box-shadow: 0 0 20px var(--node-color);
    z-index: 100;
}

/* Tooltip */
.tooltip {
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%) translateY(10px);
    background: var(--color-surface-hover);
    border: 1px solid var(--color-border);
    padding: 12px;
    border-radius: 8px;
    width: 200px;
    opacity: 0;
    visibility: hidden;
    transition: all 0.2s ease;
    pointer-events: none;
    text-align: center;
}

.tooltip strong {
    display: block;
    color: var(--color-text);
    margin-bottom: 4px;
}

.tooltip p {
    margin: 0;
    color: var(--color-text-dim);
    font-size: 0.8rem;
    line-height: 1.4;
}

.node.item .item-content:hover .tooltip {
    opacity: 1;
    visibility: visible;
    transform: translateX(-50%) translateY(14px);
}

/* Responsive adjustments */
@media (max-width: 768px) {

    /* Override absolute centering for mobile nodes to respect Top-Left positioning calculation logic */
    .node.mobile-node {
        transform: translate(0, -50%);
        /* Only translate Y to center vertically on the line */
    }

    /* Center Node Mobile */
    .node.center .center-content {
        width: 40px;
        height: 40px;
        box-shadow: 0 0 20px rgba(66, 133, 244, 0.4);
    }

    .g-logo {
        font-size: 20px;
    }

    .center-label {
        margin-left: 12px;
        font-weight: 700;
        color: #fff;
        white-space: nowrap;
        position: absolute;
        left: 100%;
    }

    /* Category Labels Mobile */
    .node.category .cat-content {
        padding: 6px 16px;
        font-size: 0.85rem;
        background: transparent;
        border: none;
        border-left: 2px solid var(--node-color);
        border-radius: 0;
        box-shadow: none;
        text-align: left;
    }

    /* Item Layout Mobile */
    .node.item .item-content {
        width: auto;
        height: 36px;
        padding: 0 16px 0 8px;
        /* Right padding for visual balance */
        border-radius: 100px;
        display: flex;
        align-items: center;
        /* Ensure vertical centering */
        justify-content: flex-start;
        /* Align icon and text to the left */
        gap: 10px;
        background: rgba(30, 30, 40, 0.8);
        /* Darker background for contrast */
        border: 1px solid var(--color-border);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    }

    .item-icon {
        flex-shrink: 0;
        color: var(--node-color);
        /* Explicitly set icon color */
    }

    .item-label-mobile {
        font-size: 0.85rem;
        color: var(--color-text);
        white-space: nowrap;
        font-weight: 500;
    }

    /* Scale down center node */
    .node.center .center-content {
        width: 50px;
        height: 50px;
    }

    .g-logo {
        font-size: 24px;
    }

    /* Scale down category labels */
    .node.category .cat-content {
        padding: 6px 12px;
        font-size: 0.75rem;
        border-width: 1px;
    }

    /* Scale down items */
    .node.item .item-content {
        width: 32px;
        height: 32px;
        border-radius: 8px;
    }

    /* Hide tooltips on touch/mobile to prevent obstruction, 
     or rely on click to open link directly */
    .tooltip {
        display: none;
    }
}
</style>
