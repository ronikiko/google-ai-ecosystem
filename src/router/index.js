import { createRouter, createWebHistory } from 'vue-router'
import GridView from '../views/GridView.vue'
import GraphView from '../views/GraphView.vue'

const routes = [
	{
		path: '/',
		name: 'Graph',
		component: GraphView,
	},
	{
		path: '/grid',
		name: 'Grid',
		component: GridView,
	},
]

const router = createRouter({
	history: createWebHistory(),
	routes,
})

export default router
