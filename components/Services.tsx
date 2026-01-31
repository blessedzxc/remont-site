import { Paintbrush, Home, Hammer, Palette, Check } from 'lucide-react'

const services = [
  {
    icon: Paintbrush,
    title: 'Косметический ремонт',
    price: 'от 11 000 ₽/м²',
    description: 'Обновление внешнего вида без капитальных работ',
    features: [
      'Покраска стен и потолков',
      'Поклейка обоев',
      'Замена напольного покрытия',
      'Обновление дверей и откосов',
    ],
  },
  {
    icon: Home,
    title: 'Стандартный ремонт',
    price: 'от 15 000 ₽/м²',
    popular: true,
    description: 'Оптимальное соотношение цены и качества',
    features: [
      'Выравнивание стен и потолков',
      'Стяжка пола',
      'Замена электрики по месту',
      'Полная отделка под ключ',
    ],
  },
  {
    icon: Hammer,
    title: 'Капитальный ремонт',
    price: 'от 20 000 ₽/м²',
    description: 'Полное обновление с заменой коммуникаций',
    features: [
      'Демонтаж до основания',
      'Замена электропроводки',
      'Замена сантехнических труб',
      'Перепланировка (при необходимости)',
    ],
  },
  {
    icon: Palette,
    title: 'По дизайн-проекту',
    price: 'по договорённости',
    description: 'Воплощение вашего стиля и идей',
    features: [
      'Работа по вашему проекту',
      'Подбор материалов',
      'Авторский надзор',
      'Индивидуальные решения',
    ],
  },
]

export default function Services() {
  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        {/* Заголовок */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-900 mb-4">
            Виды ремонта
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Выберите подходящий вариант или обсудим индивидуальное решение
          </p>
        </div>
        
        {/* Карточки услуг */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className={`relative p-6 rounded-2xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                service.popular
                  ? 'bg-primary-900 text-white ring-4 ring-accent-500/50'
                  : 'bg-white'
              }`}
            >
              {/* Популярный бейдж */}
              {service.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-accent-500 text-primary-900 text-xs font-bold px-3 py-1 rounded-full">
                    ПОПУЛЯРНЫЙ
                  </span>
                </div>
              )}
              
              {/* Иконка */}
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                service.popular ? 'bg-accent-500' : 'bg-primary-900/10'
              }`}>
                <service.icon className={`w-6 h-6 ${
                  service.popular ? 'text-primary-900' : 'text-primary-900'
                }`} />
              </div>
              
              {/* Название и цена */}
              <h3 className={`text-xl font-semibold mb-1 ${
                service.popular ? 'text-white' : 'text-primary-900'
              }`}>
                {service.title}
              </h3>
              <p className={`text-lg font-bold mb-3 ${
                service.popular ? 'text-accent-400' : 'text-accent-500'
              }`}>
                {service.price}
              </p>
              
              {/* Описание */}
              <p className={`text-sm mb-4 ${
                service.popular ? 'text-gray-300' : 'text-gray-600'
              }`}>
                {service.description}
              </p>
              
              {/* Список */}
              <ul className="space-y-2">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                      service.popular ? 'text-accent-400' : 'text-accent-500'
                    }`} />
                    <span className={`text-sm ${
                      service.popular ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
