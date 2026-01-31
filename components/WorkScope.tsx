import { Trash2, Square, Layers, CircleDot, Bath, DoorOpen, Sparkles, Zap, Truck } from 'lucide-react'

const mainWorks = [
  {
    icon: Trash2,
    title: 'Демонтаж и подготовка',
    items: ['Снятие старых покрытий', 'Вывоз мусора', 'Подготовка поверхностей'],
  },
  {
    icon: Square,
    title: 'Стены',
    items: ['Выравнивание', 'Шпаклёвка', 'Обои или покраска'],
  },
  {
    icon: Layers,
    title: 'Пол',
    items: ['Стяжка / наливной пол', 'Ламинат', 'Линолеум или плитка'],
  },
  {
    icon: CircleDot,
    title: 'Потолок',
    items: ['Подготовка', 'Покраска', 'Другие варианты отделки'],
  },
  {
    icon: Bath,
    title: 'Санузел',
    items: ['Плитка на стены и пол', 'Установка сантехники', 'Разводка по месту'],
  },
  {
    icon: DoorOpen,
    title: 'Финишная отделка',
    items: ['Установка дверей', 'Откосы', 'Плинтуса'],
  },
]

const additionalWorks = [
  { icon: Sparkles, title: 'Натяжные потолки' },
  { icon: Zap, title: 'Сложная электрика' },
  { icon: Bath, title: 'Перенос сантехники' },
  { icon: Truck, title: 'Вывоз мусора' },
]

export default function WorkScope() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        {/* Заголовок */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-900 mb-4">
            Что входит в работу
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Под ваш бюджет — все работы обсуждаем и согласуем заранее
          </p>
        </div>
        
        {/* Основные работы */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {mainWorks.map((work, index) => (
            <div
              key={index}
              className="p-6 bg-gray-50 rounded-2xl hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-primary-900 rounded-xl flex items-center justify-center">
                  <work.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-primary-900">
                  {work.title}
                </h3>
              </div>
              <ul className="space-y-2">
                {work.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-600">
                    <span className="w-1.5 h-1.5 bg-accent-500 rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        {/* Дополнительные работы */}
        <div className="bg-gradient-to-r from-primary-900 to-primary-800 rounded-2xl p-8">
          <h3 className="text-xl font-semibold text-white mb-6 text-center">
            Дополнительно — обсуждаем на замере
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {additionalWorks.map((work, index) => (
              <div
                key={index}
                className="flex items-center gap-3 bg-white/10 rounded-xl p-4 hover:bg-white/20 transition-colors"
              >
                <work.icon className="w-5 h-5 text-accent-400" />
                <span className="text-white text-sm">{work.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
