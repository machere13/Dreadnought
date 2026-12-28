import Parity from './Parity.vue'
import '../queue/parity.css'
import Charts from './Charts.vue'
import Records from './Records.vue'
import Compose from './Compose.vue'
import Access from './Access.vue'
import { createApp } from 'vue'
import Report from './Report.vue'
import Workspace from './Workspace.vue'
import Overlays from './Overlays.vue'
import Feedback from './Feedback.vue'
import Controls from './Controls.vue'
import Queue from './Queue.vue'
import '../queue/styles.css'

import Screens from './Screens.vue'
import {isScreen} from '../queue/screens'
import '../queue/screens.css'
if(isScreen())document.querySelector('main')?.setAttribute('data-workspace','')
window.addEventListener('hashchange',()=>{if(isScreen()||document.querySelector('.scenario'))location.reload()})
const params = new URLSearchParams(location.search)
if (params.has('compose')) document.title = 'Планирование встречи — Vue'
if (params.has('charts')) document.title = 'Нагрузка на сервисы'
if (params.has('records')) document.title = 'Проекты команды'
if (params.has('parity') || params.has('charts') || params.has('records') || params.has('compose') || params.has('access') || params.has('workspace') || params.has('report')) document.querySelector('main')?.setAttribute('data-workspace', '')
createApp(isScreen()?Screens:params.has('parity') ? Parity : params.has('charts') ? Charts : params.has('records') ? Records : params.has('compose') ? Compose : params.has('access') ? Access : params.has('report') ? Report : params.has('workspace') ? Workspace : params.has('overlays') ? Overlays : params.has('feedback') ? Feedback : params.has('controls') ? Controls : Queue).mount('main')
