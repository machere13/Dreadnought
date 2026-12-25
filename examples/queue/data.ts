const subjects = [
  'Доступ к проекту',
  'Перенос документов',
  'Подключение домена',
  'Изменение адреса',
  'Экспорт отчёта',
  'Приглашение в команду',
  'Уведомления о задачах',
  'Архив за прошлый год',
  'Восстановление файла',
  'Права редактора',
]
const names = ['Анна Орлова', 'Марк Серов', 'Даша Волкова', 'Антон Ким']
const requests = Array.from({ length: 37 }, (_, i) => ({
  id: 1280 - i,
  title: subjects[i % subjects.length],
  author: names[i % names.length],
  unread: i % 5 === 0,
}))

export function queue(unread: boolean, page: number, query = '') {
  const search = query.trim().toLowerCase()
  const rows = requests.filter(row => (!unread || row.unread) &&
    [row.title, row.author, String(row.id)].some(text => text.toLowerCase().includes(search)))
  const offset = (page - 1) * 10
  return { total: rows.length, rows: rows.slice(offset, offset + 10) }
}

export const teams = [
  {value:'support', label:'Поддержка'},
  {value:'dev', label:'Разработка'},
]
export function createDrafts() {
  return Object.fromEntries(requests.map(({id})=>[id,{team:'support',priority:'normal',done:false}]))
}
