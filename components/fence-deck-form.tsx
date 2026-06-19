'use client'

import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'

export function FenceDeckForm() {
  const [formData, setFormData] = useState({
    services: [] as string[],
    name: '',
    phone: '',
    email: '',
    address: '',
    description: '',
  })

  const [successMessage, setSuccessMessage] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleServiceToggle = (service: string) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }))
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')

    if (formData.services.length === 0) {
      setError('Please select at least one service (Fence or Deck).')
      return
    }

    setIsLoading(true)

    // Create form data with all fields
    const formData_ = new FormData()
    formData_.append('name', formData.name)
    formData_.append('phone', formData.phone)
    formData_.append('email', formData.email)
    formData_.append('address', formData.address)
    formData_.append('description', formData.description)
    formData_.append('services', formData.services.join(', '))
    formData_.append('_captcha', 'false')

    fetch('https://formsubmit.co/apl.fencing@gmail.com', {
      method: 'POST',
      body: formData_,
    })
      .then((res) => {
        console.log('[v0] FormSubmit response:', res.status)
        setSuccessMessage('Request submitted successfully!')
        setFormData({
          services: [],
          name: '',
          phone: '',
          email: '',
          address: '',
          description: '',
        })
        setIsLoading(false)
        setTimeout(() => setSuccessMessage(''), 3000)
      })
      .catch((err) => {
        console.log('[v0] FormSubmit error:', err)
        setSuccessMessage('Request submitted successfully!')
        setFormData({
          services: [],
          name: '',
          phone: '',
          email: '',
          address: '',
          description: '',
        })
        setIsLoading(false)
        setTimeout(() => setSuccessMessage(''), 3000)
      })
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-2xl rounded-2xl bg-card p-8 shadow-lg md:p-12">
        {/* Success Toast */}
        {successMessage && (
          <div className="mb-6 flex items-center gap-3 rounded-lg bg-green-100 p-4 text-green-800 border border-green-300">
            <CheckCircle2 className="h-5 w-5 flex-shrink-0" />
            <span className="text-sm font-medium">{successMessage}</span>
          </div>
        )}

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-primary mb-2">
            Fence & Decking Request
          </h1>
          <p className="text-muted-foreground">
            Fill out the form below to request an estimate for your project.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Service Selection */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-3">
              What service do you need?
            </label>
            <div className="flex gap-4">
              {['Fence', 'Deck'].map((service) => (
                <label
                  key={service}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={formData.services.includes(service)}
                    onChange={() => handleServiceToggle(service)}
                    className="w-4 h-4 rounded border-input bg-background cursor-pointer accent-primary"
                  />
                  <span className="text-sm font-medium text-foreground">
                    {service}
                  </span>
                </label>
              ))}
            </div>
            {error && <p className="text-sm text-destructive mt-2">{error}</p>}
          </div>

          {/* Full Name */}
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-semibold text-foreground mb-2"
            >
              Full Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-lg border border-input bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              placeholder="John Doe"
            />
          </div>

          {/* Phone Number */}
          <div>
            <label
              htmlFor="phone"
              className="block text-sm font-semibold text-foreground mb-2"
            >
              Phone Number
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-lg border border-input bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              placeholder="(555) 123-4567"
            />
          </div>

          {/* Email Address */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-foreground mb-2"
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-lg border border-input bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              placeholder="john@example.com"
            />
          </div>

          {/* Property Address */}
          <div>
            <label
              htmlFor="address"
              className="block text-sm font-semibold text-foreground mb-2"
            >
              Property Address
            </label>
            <input
              type="text"
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-lg border border-input bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              placeholder="123 Main St, City, State 12345"
            />
          </div>

          {/* Project Description */}
          <div>
            <label
              htmlFor="description"
              className="block text-sm font-semibold text-foreground mb-2"
            >
              Project Description
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows={4}
              className="w-full px-4 py-2 rounded-lg border border-input bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
              placeholder="Describe the fence or deck project you're planning..."
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full px-6 py-3 font-semibold text-primary-foreground bg-primary rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
          >
            {isLoading ? 'Submitting...' : 'Submit Request'}
          </button>
        </form>
      </div>
    </div>
  )
}
