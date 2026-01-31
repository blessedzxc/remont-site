import { Users, Ruler, Wallet, Calculator } from 'lucide-react'

const benefits = [
  {
    icon: Users,
    title: 'Без посредников',
    description: 'Работаем напрямую — без накруток и переплат',
  },
  {
    icon: Ruler,
    title: 'Бесплатный замер',
    description: 'Выезд мастера, замер и составление сметы бесплатно',
  },
  {
    icon: Wallet,
    title: 'Под ваш бюджет',
    description: 'Подберём варианты материалов и работ под любой бюджет',
  },
  {
    icon: Calculator,
    title: 'Точная стоимость',
    description: 'После замера называем точную цену — без скрытых платежей',
  },
]

export default function Benefits() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        {/* Заголовок */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-900 mb-4">
            Почему выбирают нас
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Прозрачные условия и честный подход к каждому клиенту
          </p>
        </div>
        
        {/* Карточки */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group p-6 bg-gray-50 rounded-2xl hover:bg-primary-900 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <div className="w-14 h-14 bg-accent-500/10 group-hover:bg-accent-500 rounded-xl flex items-center justify-center mb-4 transition-colors duration-300">
                <benefit.icon className="w-7 h-7 text-accent-500 group-hover:text-primary-900 transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-semibold text-primary-900 group-hover:text-white mb-2 transition-colors duration-300">
                {benefit.title}
              </h3>
              <p className="text-gray-600 group-hover:text-gray-300 transition-colors duration-300">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
