'use client'

import { Phone, FileText } from 'lucide-react'

export default function Hero() {
  const scrollToForm = () => {
    document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900 text-white">
      {/* Декоративный паттерн */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>
      
      <div className="relative max-w-6xl mx-auto px-4 py-20 md:py-32">
        <div className="text-center">
          {/* Бейдж */}
          <div className="inline-flex items-center gap-2 bg-accent-500/20 border border-accent-500/30 rounded-full px-4 py-2 mb-6">
            <span className="w-2 h-2 bg-accent-500 rounded-full animate-pulse" />
            <span className="text-accent-400 font-medium text-sm">Бесплатный замер и смета</span>
          </div>
          
          {/* Заголовок */}
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
            Ремонт под ключ
            <span className="block text-accent-400 mt-2">от 11 000 ₽/м²</span>
          </h1>
          
          {/* Подзаголовок */}
          <p className="text-xl md:text-2xl text-gray-300 mb-4 max-w-2xl mx-auto">
            Квартиры • Дома • Офисы
          </p>
          <p className="text-lg text-gray-400 mb-10 max-w-xl mx-auto">
            Любые объёмы и сроки. Работаем без посредников — напрямую с мастерами.
          </p>
          
          {/* Кнопки */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={scrollToForm}
              className="inline-flex items-center justify-center gap-2 bg-accent-500 hover:bg-accent-600 text-primary-900 font-semibold px-8 py-4 rounded-lg transition-all duration-200 hover:scale-105 shadow-lg shadow-accent-500/25"
            >
              <FileText className="w-5 h-5" />
              Оставить заявку
            </button>
            
            <a
              href="tel:+79644228181"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-8 py-4 rounded-lg transition-all duration-200 hover:scale-105"
            >
              <Phone className="w-5 h-5" />
              +7 964 422-81-81
            </a>
          </div>
          
          {/* Доп. информация */}
          <p className="mt-8 text-gray-400 text-sm">
            Георгий — звонки, WhatsApp, Telegram
          </p>
        </div>
      </div>
      
      {/* Волна снизу */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
        </svg>
      </div>
    </section>
  )
}
