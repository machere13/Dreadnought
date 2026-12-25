import { createApp } from 'vue'
import Controls from './Controls.vue'
import Queue from './Queue.vue'
import '../queue/styles.css'

createApp(new URLSearchParams(location.search).has('controls') ? Controls : Queue).mount('main')
