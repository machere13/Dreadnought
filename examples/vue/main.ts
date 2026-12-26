import { createApp } from 'vue'
import Overlays from './Overlays.vue'
import Feedback from './Feedback.vue'
import Controls from './Controls.vue'
import Queue from './Queue.vue'
import '../queue/styles.css'

const params = new URLSearchParams(location.search)
createApp(params.has('overlays') ? Overlays : params.has('feedback') ? Feedback : params.has('controls') ? Controls : Queue).mount('main')
