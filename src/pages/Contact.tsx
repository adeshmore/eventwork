import { useState } from 'react'

interface FormData {
  name: string
  email: string
  phone: string
  message: string
}

interface FormStatus {
  type: 'idle' | 'loading' | 'success' | 'error'
  message: string
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  const [formStatus, setFormStatus] = useState<FormStatus>({
    type: 'idle',
    message: ''
  })

  const [errors, setErrors] = useState<Partial<FormData>>({})

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    // Clear error when user starts typing
    if (errors[name as keyof FormData]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setFormStatus({ type: 'loading', message: 'Sending message...' })

    try {
      // const response = await fetch('http://localhost:5000/api/contact', {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify(formData),
      // })

      // if (response.ok) {
      //   setFormStatus({ 
      //     type: 'success', 
      //     message: 'Thank you! Your message has been sent successfully.' 
      //   })
      //   setFormData({
      //     name: '',
      //     email: '',
      //     phone: '',
      //     message: ''
      //   })
      // } else {
      //   const errorData = await response.json()
      //   setFormStatus({ 
      //     type: 'error', 
      //     message: errorData.message || 'Failed to send message. Please try again.' 
      //   })
      // }
       setFormStatus({
        type: 'error',
       message: '⚠️ Contact form backend not live yet. Coming soon!'
  })
    } catch (error) {
      console.error('Error submitting form:', error)
      setFormStatus({ 
        type: 'error', 
        message: 'Network error. Please check your connection and try again.' 
      })
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        {/* Status Message */}
        {formStatus.type !== 'idle' && (
          <div className={`mb-6 p-4 rounded-lg text-center ${
            formStatus.type === 'success' 
              ? 'bg-green-100 text-green-800 border border-green-200' 
              : formStatus.type === 'error'
              ? 'bg-red-100 text-red-800 border border-red-200'
              : 'bg-blue-100 text-blue-800 border border-blue-200'
          }`}>
            {formStatus.type === 'loading' && (
              <div className="flex items-center justify-center space-x-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                <span>{formStatus.message}</span>
              </div>
            )}
            {formStatus.type !== 'loading' && formStatus.message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Name Field */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-black uppercase tracking-wide">
              ENTER YOUR NAME<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              disabled={formStatus.type === 'loading'}
              className={`w-full bg-transparent border-0 border-b-2 focus:outline-none text-black placeholder-gray-400 py-2 ${
                errors.name 
                  ? 'border-red-500 focus:border-red-500' 
                  : 'border-black focus:border-black'
              }`}
              placeholder=""
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name}</p>
            )}
          </div>

          {/* Email Field */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-black uppercase tracking-wide">
              ENTER YOUR EMAIL<span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              disabled={formStatus.type === 'loading'}
              className={`w-full bg-transparent border-0 border-b-2 focus:outline-none text-black placeholder-gray-400 py-2 ${
                errors.email 
                  ? 'border-red-500 focus:border-red-500' 
                  : 'border-black focus:border-black'
              }`}
              placeholder=""
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          {/* Phone Field */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-black uppercase tracking-wide">
              PHONE NUMBER
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              disabled={formStatus.type === 'loading'}
              className="w-full bg-transparent border-0 border-b-2 border-black focus:outline-none focus:border-black text-black placeholder-gray-400 py-2"
              placeholder=""
            />
          </div>

          {/* Message Field */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-black uppercase tracking-wide">
              YOUR MESSAGE<span className="text-red-500">*</span>
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              disabled={formStatus.type === 'loading'}
              rows={6}
              className={`w-full bg-transparent border focus:outline-none text-black placeholder-gray-400 py-2 px-0 resize-none ${
                errors.message 
                  ? 'border-red-500 focus:border-red-500' 
                  : 'border-black focus:border-black'
              }`}
              placeholder=""
            />
            {errors.message && (
              <p className="text-red-500 text-sm mt-1">{errors.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <div className="flex justify-center pt-4">
            <button
              type="submit"
              disabled={formStatus.type === 'loading'}
              className={`flex items-center space-x-2 font-medium uppercase tracking-wide transition-opacity ${
                formStatus.type === 'loading'
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-black hover:opacity-70'
              }`}
            >
              <div className="w-4 h-6 border-l-2 border-current"></div>
              <span>
                {formStatus.type === 'loading' ? 'SENDING...' : 'SUBMIT'}
              </span>
              <div className="w-4 h-6 border-r-2 border-current"></div>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
