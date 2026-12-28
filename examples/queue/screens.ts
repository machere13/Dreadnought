import {
  checkCode,
  loadParticipants,
  pause,
  projects,
  teams,
  type Dataset,
  type Team,
} from './fixtures';
import { folders, initialFiles, copyName, folderPath, type FileEntry } from './fileFixtures';
import { chunks, defaults, initial, names, rows, formatDay, type Task } from './scenarioData';
export const titles = {
  files: 'Файлы',
  board: 'Канбан',
  analytics: 'Аналитика',
  'dependent-form': 'Заявка на проект',
  crud: 'Команда',
  chat: 'Чат с источниками',
};
export const route = () => location.hash.slice(1);
export const isScreen = () => Object.hasOwn(titles, route());
export class ScreensModel {
  constructor(
    private changed: () => void,
    private history: () => HTMLElement | undefined,
  ) {}
  following = true;
  trackHistory() {
    const node = this.history();
    if (node) this.following = node.scrollHeight - node.clientHeight - node.scrollTop <= 24;
  }
  latest() {
    this.following = true;
    const node = this.history();
    if (node) {
      node.focus({ preventScroll: true });
      node.scrollTop = node.scrollHeight;
    }
  }
  private followHistory() {
    if (!this.following) return;
    requestAnimationFrame(() => {
      const node = this.history();
      if (this.following && node?.isConnected) node.scrollTop = node.scrollHeight;
    });
  }
  screen = route();
  links = Object.entries(titles).map(([key, title]) => ({ key, title }));
  title = titles[this.screen as keyof typeof titles];
  message = '';
  busy = false;
  private pending?: AbortController;
  dispose() {
    this.pending?.abort();
  }
  private begin() {
    this.dispose();
    this.pending = new AbortController();
    this.message = '';
    this.busy = true;
    return this.pending.signal;
  }
  private finish(signal: AbortSignal) {
    if (!signal.aborted) {
      this.busy = false;
      this.changed();
    }
  }
  people: Record<string, string | number>[] = [];
  columns = [
    { key: 'name', label: 'Имя', required: true },
    { key: 'email', label: 'Email', type: 'email' as const, required: true },
    { key: 'city', label: 'Город', required: true },
  ];
  grid = { filterBar: { placeholder: 'Имя, email или город' } };
  filters = [{ key: 'city', label: 'Город', options: ['Москва', 'Казань'] }];
  async load(mode: Dataset) {
    const signal = this.begin();
    try {
      this.people = await loadParticipants(mode, signal);
    } catch {
      if (!signal.aborted) this.message = 'Не удалось загрузить участников';
    } finally {
      this.finish(signal);
    }
  }
  folders = folders;
  folder = 'root';
  files = [...initialFiles];
  query = '';
  kind = '';
  preview?: FileEntry;
  get path() {
    return folderPath(this.folder);
  }
  get entries() {
    return [...folders, ...this.files].filter(
      (e) =>
        e.parent === this.folder &&
        (!this.kind || this.kind === e.kind) &&
        e.name.toLowerCase().includes(this.query.toLowerCase()),
    );
  }
  open(e: FileEntry) {
    if (e.kind === 'folder') {
      this.folder = e.id;
      this.query = this.kind = '';
      this.preview = undefined;
    } else this.preview = e;
    this.message = '';
  }
  copy(e: FileEntry) {
    const name = copyName(e, this.files);
    this.files.push({ ...e, name, id: 'copy-' + this.files.length });
    this.message = name;
  }
  teams = teams;
  team = '';
  project = '';
  code = '';
  note = '';
  get projects() {
    return this.team ? projects[this.team as Team] : [];
  }
  reset() {
    this.dispose();
    this.busy = false;
    this.team = this.project = this.code = this.note = this.message = '';
  }
  async submit() {
    if (!this.team || !this.project) {
      this.message = 'Выберите команду и проект';
      return;
    }
    const signal = this.begin();
    try {
      const error = await checkCode(this.code, signal);
      if (error) {
        this.message = error;
        return;
      }
      await pause(150, signal);
      this.message =
        this.code.trim().toLowerCase() === 'offline'
          ? 'Не удалось отправить заявку'
          : 'Заявка отправлена. Код: ' + this.code;
    } catch (e) {
      if (!signal.aborted) throw e;
    } finally {
      this.finish(signal);
    }
  }
  projectId = 'library';
  period = 30;
  mode = 'ready';
  formatDay = formatDay;
  get series() {
    return (['requests', 'errors'] as const).map((id) => ({
      id,
      label: id === 'requests' ? 'Запросы' : 'Ошибки',
      data: rows
        .slice(0, this.period)
        .map((r) => ({ x: r.x, y: r[id] * (this.projectId === 'website' ? 2 : 1) })),
    }));
  }
  get totals() {
    return this.series
      .map((s) => s.label + ' ' + s.data.reduce((v, r) => v + r.y, 0).toLocaleString('ru-RU'))
      .join(', ');
  }
  columnsBoard = initial.map((c) => ({ id: c.id, label: names[c.id], items: [...c.items] }));
  tasks = structuredClone(defaults);
  archived: { id: string; column: string }[] = [];
  drag = '';
  refuse = false;
  draft: Task = { title: '', description: '', priority: 'Обычный' };
  draftColumn = 'todo';
  editId = '';
  editing = false;
  private seq = 0;
  edit(id = '', copy = false) {
    this.draftColumn = this.columnsBoard.find((c) => c.items.includes(id))?.id ?? 'todo';
    this.editId = id;
    this.draft = id ? { ...this.tasks[id] } : { title: '', description: '', priority: 'Обычный' };
    if (copy) {
      this.editId = '';
      this.draft.title += ' — копия';
    }
    this.editing = true;
  }
  save() {
    if (!this.draft.title.trim()) return;
    const id = this.editId || 'task' + ++this.seq;
    this.tasks[id] = { ...this.draft, title: this.draft.title.trim() };
    if (!this.editId) this.columnsBoard.find((c) => c.id === this.draftColumn)!.items.push(id);
    else this.move(id, this.draftColumn, undefined, true);
    this.editing = false;
  }
  move(id: string, target: string, before?: string, editing = false) {
    this.drag = '';
    if (!id || id === 'locked' || id === before) return;
    const source = this.columnsBoard.find((c) => c.items.includes(id));
    const destination = this.columnsBoard.find((c) => c.id === target);
    if (!source || (!destination && target !== 'archive')) return;
    if (source === destination && !before && editing) return;
    if (this.refuse && !editing && destination) {
      this.message = 'Перенос отклонён';
      return;
    }
    source.items = source.items.filter((k) => k !== id);
    if (destination) {
      const index = before ? destination.items.indexOf(before) : -1;
      destination.items.splice(index < 0 ? destination.items.length : index, 0, id);
      this.message = 'Задача перемещена';
    } else {
      this.archived.push({ id, column: source.id });
      this.message = 'Задача в архиве';
    }
  }
  restore(id: string) {
    const item = this.archived.find((a) => a.id === id);
    if (!item) return;
    this.archived = this.archived.filter((a) => a.id !== id);
    this.columnsBoard.find((c) => c.id === item.column)!.items.push(id);
    this.message = 'Задача восстановлена';
  }
  resetChat(long = false) {
    this.stop();
    this.following = !long;
    const history = this.history();
    if (history) history.scrollTop = 0;
    this.source = false;
    this.question = '';
    this.messages = long
      ? Array.from({ length: 20 }, (_, i) => ({
          question: 'Вопрос ' + (i + 1) + ': как собрать интерфейс?',
          answer:
            'Готовые компоненты используют публичные механизмы библиотеки. Их можно сочетать и заменять отдельные части.',
          status: '',
        }))
      : [];
  }
  get canRetry() {
    return ['Ответ остановлен', 'Ошибка ответа'].includes(this.messages.at(-1)?.status ?? '');
  }
  question = '';
  messages: { question: string; answer: string; status: string }[] = [];
  fail = false;
  source = false;
  stop() {
    if (!this.busy) return;
    this.dispose();
    this.busy = false;
    this.messages.at(-1)!.status = 'Ответ остановлен';
  }
  async send(retry = false) {
    if (this.busy || (retry ? !this.canRetry : !this.question.trim())) return;
    if (!retry) {
      this.messages.push({ question: this.question.trim(), answer: '', status: '' });
      this.question = '';
    }
    const m = this.messages.at(-1)!;
    m.answer = '';
    m.status = 'Ответ поступает';
    this.followHistory();
    const fail = this.fail;
    this.fail = false;
    const signal = this.begin();
    try {
      for (const [i, chunk] of chunks.entries()) {
        await pause(180, signal);
        if (fail && i === 2) {
          m.status = 'Ошибка ответа';
          return;
        }
        m.answer += chunk;
        this.followHistory();
        this.changed();
      }
      m.status = 'Ответ готов';
    } catch (e) {
      if (!signal.aborted) throw e;
    } finally {
      this.finish(signal);
      this.followHistory();
    }
  }
}
