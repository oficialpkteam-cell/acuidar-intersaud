'use client'

import { useState } from 'react'

export default function CadastroPage() {
  const [formData, setFormData] = useState({
    nome: '',
    contato: '',
    endereco: '',
    curso: '',
    graduado: 'Não',
    area: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('https://formspree.io/f/xzdppady', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitSuccess(true)
        setFormData({
          nome: '',
          contato: '',
          endereco: '',
          curso: '',
          graduado: 'Não',
          area: ''
        })
      }
    } catch (error) {
      console.error('Erro ao enviar formulário:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#f4f7f6] py-8 px-4 flex items-center justify-center">
      <div className="bg-white max-w-lg w-full rounded-2xl shadow-xl border-t-8 border-[#79B94D] p-8">
        
        {/* Header com Logos */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-6 mb-6">
            <img 
              src="https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/795552f2-ad5c-4fd9-9ac3-98ac28cbc2b7.jpg" 
              alt="Logo Acuidar" 
              className="h-32 w-auto object-contain"
            />
            <img 
              src="https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/149b0eb8-4e1d-4d48-973c-217aaf7252f1.jpg" 
              alt="Logo Inter Saúde" 
              className="h-32 w-auto object-contain"
            />
          </div>
        </div>

        {submitSuccess && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-800 text-center">
            ✅ Cadastro enviado com sucesso! Entraremos em contato em breve.
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          
          <div>
            <label htmlFor="nome" className="block text-sm font-bold text-[#002D32] mb-2">
              Nome Completo
            </label>
            <input
              type="text"
              id="nome"
              name="nome"
              value={formData.nome}
              onChange={handleChange}
              placeholder="Digite seu nome"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#79B94D] focus:ring-2 focus:ring-[#79B94D]/20 transition-all"
            />
          </div>

          <div>
            <label htmlFor="contato" className="block text-sm font-bold text-[#002D32] mb-2">
              Contato (WhatsApp)
            </label>
            <input
              type="tel"
              id="contato"
              name="contato"
              value={formData.contato}
              onChange={handleChange}
              placeholder="(00) 00000-0000"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#79B94D] focus:ring-2 focus:ring-[#79B94D]/20 transition-all"
            />
          </div>

          <div>
            <label htmlFor="endereco" className="block text-sm font-bold text-[#002D32] mb-2">
              Endereço
            </label>
            <input
              type="text"
              id="endereco"
              name="endereco"
              value={formData.endereco}
              onChange={handleChange}
              placeholder="Rua, Número, Bairro"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#79B94D] focus:ring-2 focus:ring-[#79B94D]/20 transition-all"
            />
          </div>

          <div>
            <label htmlFor="curso" className="block text-sm font-bold text-[#002D32] mb-2">
              Curso de Interesse
            </label>
            <input
              type="text"
              id="curso"
              name="curso"
              value={formData.curso}
              onChange={handleChange}
              placeholder="Qual curso deseja fazer?"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#79B94D] focus:ring-2 focus:ring-[#79B94D]/20 transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-[#002D32] mb-3">
              Você é graduado(a)?
            </label>
            <div className="flex gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="graduado"
                  value="Sim"
                  checked={formData.graduado === 'Sim'}
                  onChange={handleChange}
                  className="w-4 h-4 text-[#79B94D] focus:ring-[#79B94D]"
                />
                <span className="text-[#002D32]">Sim</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="graduado"
                  value="Não"
                  checked={formData.graduado === 'Não'}
                  onChange={handleChange}
                  className="w-4 h-4 text-[#79B94D] focus:ring-[#79B94D]"
                />
                <span className="text-[#002D32]">Não</span>
              </label>
            </div>
          </div>

          <div>
            <label htmlFor="area" className="block text-sm font-bold text-[#002D32] mb-2">
              Em qual área?
            </label>
            <input
              type="text"
              id="area"
              name="area"
              value={formData.area}
              onChange={handleChange}
              placeholder="Ex: Enfermagem, Pedagogia..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#79B94D] focus:ring-2 focus:ring-[#79B94D]/20 transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 bg-[#79B94D] text-white font-bold text-lg rounded-lg hover:bg-[#629a3d] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
          >
            {isSubmitting ? 'Enviando...' : 'Enviar Cadastro'}
          </button>
        </form>
      </div>
    </div>
  )
}
