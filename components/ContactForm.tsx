'use client'

import { useState } from 'react'
import { Send, CheckCircle, AlertCircle, Phone } from 'lucide-react'

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    propertyType: '',
    comment: '',
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')

    try {
      // Замените YOUR_FORMSPREE_ID на ваш ID из formspree.io
      const response = await fetch('https://formspree.io/f/xzdgqqvb', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          propertyType: formData.propertyType,
          comment: formData.comment,
        }),
      })

      if (response.ok) {
        setStatus('success')
        setFormData({ name: '', phone: '', propertyType: '', comment: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section id="contact-form" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Левая часть */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary-900 mb-4">
              Оставьте заявку
            </h2>
            <p className="text-gray-600 text-lg mb-6">
              Перезвоним в течение 15 минут и договоримся о бесплатном замере
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-gray-600">
                <div className="w-10 h-10 bg-accent-500/10 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-accent-500" />
                </div>
                <span>Бесплатный выезд и замер</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <div className="w-10 h-10 bg-accent-500/10 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-accent-500" />
                </div>
                <span>Точная смета без скрытых платежей</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <div className="w-10 h-10 bg-accent-500/10 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-accent-500" />
                </div>
                <span>Без обязательств — просто узнайте цену</span>
              </div>
            </div>
            
            {/* Быстрый контакт */}
            <div className="mt-8 p-6 bg-primary-900 rounded-2xl">
              <p className="text-gray-300 text-sm mb-3">Или свяжитесь напрямую:</p>
              <a
                href="tel:+79644228181"
                className="flex items-center gap-3 text-white hover:text-accent-400 transition-colors"
              >
                <Phone className="w-5 h-5" />
                <span className="text-xl font-semibold">+7 964 422-81-81</span>
              </a>
              <p className="text-gray-400 text-sm mt-2">Георгий — звонки, WhatsApp, Telegram</p>
            </div>
          </div>
          
          {/* Форма */}
          <div className="bg-white rounded-2xl p-8 shadow-xl">
            {status === 'success' ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-semibold text-primary-900 mb-2">
                  Заявка отправлена!
                </h3>
                <p className="text-gray-600">
                  Перезвоним в ближайшее время
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Ваше имя
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all outline-none"
                    placeholder="Как к вам обращаться?"
                  />
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                    Телефон
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all outline-none"
                    placeholder="+7 (___) ___-__-__"
                  />
                </div>
                
                <div>
                  <label htmlFor="propertyType" className="block text-sm font-medium text-gray-700 mb-1">
                    Тип помещения
                  </label>
                  <select
                    id="propertyType"
                    name="propertyType"
                    value={formData.propertyType}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all outline-none bg-white"
                  >
                    <option value="">Выберите тип</option>
                    <option value="apartment">Квартира</option>
                    <option value="house">Частный дом</option>
                    <option value="office">Офис</option>
                    <option value="commercial">Коммерческое помещение</option>
                    <option value="other">Другое</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="comment" className="block text-sm font-medium text-gray-700 mb-1">
                    Комментарий <span className="text-gray-400">(необязательно)</span>
                  </label>
                  <textarea
                    id="comment"
                    name="comment"
                    value={formData.comment}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all outline-none resize-none"
                    placeholder="Расскажите о вашем проекте..."
                  />
                </div>
                
                {status === 'error' && (
                  <div className="flex items-center gap-2 text-red-600 text-sm">
                    <AlertCircle className="w-4 h-4" />
                    <span>Ошибка отправки. Позвоните нам напрямую.</span>
                  </div>
                )}
                
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full bg-accent-500 hover:bg-accent-600 text-primary-900 font-semibold py-4 rounded-lg transition-all duration-200 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {status === 'loading' ? (
                    <>
                      <div className="w-5 h-5 border-2 border-primary-900/30 border-t-primary-900 rounded-full animate-spin" />
                      Отправка...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Отправить заявку
                    </>
                  )}
                </button>
                
                <p className="text-xs text-gray-500 text-center">
                  Нажимая кнопку, вы соглашаетесь на обработку персональных данных
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
