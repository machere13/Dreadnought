<script setup lang="ts">
import { reactive, onBeforeUnmount } from 'vue';
import { DnButton, DnCrudView, DnLineChart } from '@dreadnought/ui/vue';
import { ScreensModel } from '../queue/screens';
const m = reactive(new ScreensModel(() => {}));
if (m.screen === 'crud') void m.load('ready');
onBeforeUnmount(() => m.dispose());
</script>
<template>
  <article class="scenario">
    <nav aria-label="Примеры">
      <template v-for="link in m.links" :key="link.key"
        ><a :href="'#' + link.key">{{ link.title }}</a></template
      >
    </nav>
    <h1>{{ m.title }}</h1>
    <template v-if="m.screen === 'files'">
      <div class="tools">
        <template v-for="f in m.folders" :key="f.id"
          ><DnButton @click="m.open(f)">{{ f.name }}</DnButton></template
        >
      </div>
      <p>
        <template v-for="f in m.path" :key="f.id"
          ><span> / {{ f.name }}</span></template
        >
      </p>
      <div class="tools">
        <label>Поиск<input v-model="m.query" placeholder="Имя в текущей папке" /></label
        ><label
          >Тип<select v-model="m.kind">
            <option value="">Все</option>
            <option value="file">Файлы</option>
            <option value="folder">Папки</option>
          </select></label
        ><DnButton
          @click="
            m.kind = '';
            m.query = '';
          "
          >Сбросить</DnButton
        >
      </div>
      <ul>
        <template v-for="e in m.entries" :key="e.id"
          ><li>
            <DnButton @click="m.open(e)">{{ e.name }}</DnButton
            ><span>{{ e.size || 'Папка' }}</span
            ><template v-if="e.kind === 'file'"
              ><DnButton @click="m.copy(e)">Создать копию</DnButton></template
            >
          </li></template
        >
      </ul>
      <template v-if="!m.entries.length"><p>Ничего не найдено</p></template>
      <template v-if="m.preview"
        ><section aria-label="Предпросмотр">
          <h2>{{ m.preview.name }}</h2>
          <p>{{ m.preview.text }}</p>
        </section></template
      >
    </template>
    <template v-if="m.screen === 'crud'">
      <div class="tools">
        <DnButton @click="m.load('ready')">Обновить список</DnButton
        ><DnButton @click="m.load('empty')">Пустой список</DnButton
        ><DnButton @click="m.load('error')">Ошибка загрузки</DnButton>
      </div>
      <template v-if="m.busy"><p>Загружаем участников…</p></template>
      <template v-if="!m.busy && !m.message"
        ><DnCrudView
          label="Участники команды"
          :rows="m.people"
          :columns="m.columns"
          :filters="m.filters"
          selectable
          @rowsChange="m.people = $event"
      /></template>
      <template v-if="m.message"
        ><DnButton @click="m.load('ready')">Повторить загрузку</DnButton></template
      >
    </template>
    <template v-if="m.screen === 'dependent-form'">
      <fieldset :disabled="m.busy">
        <label
          >Команда<select v-model="m.team" @change="m.project = ''">
            <option value="">Выберите команду</option>
            <template v-for="t in m.teams" :key="t.value"
              ><option :value="t.value">{{ t.label }}</option></template
            >
          </select></label
        >
        <label
          >Проект<select v-model="m.project" :disabled="!m.team">
            <option value="">Выберите проект</option>
            <template v-for="p in m.projects" :key="p.value"
              ><option :value="p.value">{{ p.label }}</option></template
            >
          </select></label
        >
        <label>Код заявки<input v-model="m.code" /></label
        ><label>Комментарий<input v-model="m.note" /></label>
        <DnButton @click="m.submit()">Отправить заявку</DnButton>
      </fieldset>
      <DnButton @click="m.reset()">Сбросить</DnButton>
    </template>
    <template v-if="m.screen === 'analytics'">
      <div class="tools">
        <label
          >Проект<select v-model="m.projectId">
            <option value="library">Библиотека</option>
            <option value="website">Сайт</option>
          </select></label
        >
        <label
          >Период<select v-model="m.period">
            <option :value="30">30 дней</option>
            <option :value="1000">1000 дней</option>
          </select></label
        >
        <label
          >Данные<select v-model="m.mode">
            <option value="ready">Готово</option>
            <option value="empty">Пусто</option>
            <option value="error">Ошибка</option>
          </select></label
        >
      </div>
      <template v-if="m.mode === 'ready'"
        ><p>{{ m.totals }}</p>
        <DnLineChart
          label="Запросы и ошибки"
          :series="m.series"
          :xDomain="[0, m.period - 1]"
          :yDomain="[0, 350]"
          :formatX="m.formatDay"
          xLabel="День"
          yLabel="Количество"
          :pageSize="10"
          zoom
          rangeControls
      /></template>
      <template v-if="m.mode === 'empty'"><p>За этот период данных нет</p></template>
      <template v-if="m.mode === 'error'"
        ><p>Не удалось загрузить аналитику</p>
        <DnButton @click="m.mode = 'ready'">Повторить загрузку</DnButton></template
      >
    </template>
    <template v-if="m.screen === 'board'">
      <div class="tools">
        <DnButton @click="m.edit()">Добавить задачу</DnButton
        ><DnButton @click="m.restore()">Архив ({{ m.archived.length }})</DnButton
        ><label><input type="checkbox" v-model="m.refuse" /> Отклонять переносы</label>
      </div>
      <template v-if="m.editing"
        ><fieldset>
          <label
            >Колонка<select v-model="m.draftColumn">
              <option v-for="col in m.columnsBoard" :key="col.id" :value="col.id">
                {{ col.label }}
              </option>
            </select></label
          ><label>Название<input v-model="m.draft.title" /></label
          ><label>Описание<input v-model="m.draft.description" /></label
          ><label
            >Приоритет<select v-model="m.draft.priority">
              <option>Высокий</option>
              <option>Обычный</option>
              <option>Низкий</option>
            </select></label
          ><label>Исполнитель<input v-model="m.draft.assignee" /></label
          ><label>Срок<input type="date" v-model="m.draft.due" /></label
          ><DnButton @click="m.save()">Сохранить</DnButton
          ><DnButton @click="m.editing = false">Отмена</DnButton>
        </fieldset></template
      >
      <div class="columns">
        <template v-for="c in m.columnsBoard" :key="c.id"
          ><section @dragover="$event.preventDefault()" @drop="m.move(m.drag, c.id)">
            <h2>{{ c.label }} ({{ c.items.length }})</h2>
            <template v-for="id in c.items" :key="id"
              ><div class="task" :draggable="id !== 'locked'" @dragstart="m.drag = id">
                <h3>{{ m.tasks[id].title }}</h3>
                <p>{{ m.tasks[id].description }}</p>
                <small
                  >{{ m.tasks[id].priority }} {{ m.tasks[id].assignee }}
                  {{ m.tasks[id].due }}</small
                >
                <template v-if="id !== 'locked'"
                  ><details>
                    <summary>Действия</summary>
                    <DnButton @click="m.edit(id)">Изменить</DnButton
                    ><DnButton @click="m.edit(id, true)">Создать копию</DnButton
                    ><template v-for="to in m.columnsBoard" :key="to.id"
                      ><template v-if="to.id !== c.id"
                        ><DnButton @click="m.move(id, to.id)"
                          >В колонку «{{ to.label }}»</DnButton
                        ></template
                      ></template
                    ><DnButton @click="m.move(id, 'archive')">В архив</DnButton>
                  </details></template
                >
              </div></template
            >
          </section></template
        >
      </div>
    </template>
    <template v-if="m.screen === 'chat'">
      <div class="tools">
        <DnButton @click="m.resetChat(true)">Показать длинную историю</DnButton
        ><DnButton @click="m.resetChat()">Очистить чат</DnButton>
      </div>
      <div class="history" aria-label="История сообщений" aria-live="polite">
        <template v-for="q in m.messages"
          ><h3>{{ q.question }}</h3>
          <p>{{ q.answer }}</p>
          <small>{{ q.status }}</small>
          <template v-if="q.status === 'Ответ готов'"
            ><DnButton @click="m.source = true">Архитектура</DnButton></template
          ></template
        >
      </div>
      <template v-if="m.source"
        ><section>
          <h2>Архитектура</h2>
          <p>Core — логика, Adapters — поведение, UI — оформление</p>
          <DnButton @click="m.source = false">Закрыть</DnButton>
        </section></template
      >
      <label
        >Сообщение<input
          v-model="m.question"
          @keydown.enter="m.send()"
          placeholder="Как устроена библиотека?"
      /></label>
      <label><input type="checkbox" v-model="m.fail" /> Ошибка следующего ответа</label>
      <template v-if="m.busy"><DnButton @click="m.stop()">Остановить</DnButton></template>
      <template v-if="!m.busy"
        ><DnButton @click="m.send()">Отправить</DnButton
        ><template v-if="m.canRetry"
          ><DnButton @click="m.send(true)">Повторить ответ</DnButton></template
        ></template
      >
    </template>
    <p role="status">{{ m.message }}</p>
  </article>
</template>
