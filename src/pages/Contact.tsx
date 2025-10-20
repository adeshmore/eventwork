import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Name Field */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-black uppercase tracking-wide">
              ENTER YOUR NAME<span className="text-black">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full bg-transparent border-0 border-b-2 border-black focus:outline-none focus:border-black text-black placeholder-gray-400 py-2"
              placeholder=""
            />
          </div>

          {/* Email Field */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-black uppercase tracking-wide">
              ENTER YOUR EMAIL<span className="text-black">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full bg-transparent border-0 border-b-2 border-black focus:outline-none focus:border-black text-black placeholder-gray-400 py-2"
              placeholder=""
            />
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
              className="w-full bg-transparent border-0 border-b-2 border-black focus:outline-none focus:border-black text-black placeholder-gray-400 py-2"
              placeholder=""
            />
          </div>

          {/* Message Field */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-black uppercase tracking-wide">
              YOUR MESSAGE<span className="text-black">*</span>
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={6}
              className="w-full bg-transparent border border-black focus:outline-none focus:border-black text-black placeholder-gray-400 py-2 px-0 resize-none"
              placeholder=""
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-center pt-4">
            <button
              type="submit"
              className="flex items-center space-x-2 text-black font-medium uppercase tracking-wide hover:opacity-70 transition-opacity"
            >
              <div className="w-4 h-6 border-l-2 border-black"></div>
              <span>SUBMIT</span>
              <div className="w-4 h-6 border-r-2 border-black"></div>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
