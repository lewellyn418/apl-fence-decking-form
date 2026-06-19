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

  const [submitted, setSubmitted] = useState(false)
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (formData.services.length === 0) {
      setError('Please select at least one service (Fence or Deck).')
      return
    }

    setIsLoading(true)

    try {
      const formPayload = new FormData()
      formPayload.append('services', formData.services.join(', '))
      formPayload.append('name', formData.name)
      formPayload.append('phone', formData.phone)
      formPayload.append('email', formData.email)
      formPayload.append('address', formData.address)
      formPayload.append('description', formData.description)

      const response = await fetch('https://formspree.io/f/mbjwwpvd', {
        method: 'POST',
        body: formPayload,
        headers: {
          Accept: 'application/json',
        },
      })

      if (!response.ok) {
        setError('Failed to submit request. Please try again.')
        setIsLoading(false)
        return
      }

      setSubmitted(true)
      setFormData({
        services: [],
        name: '',
        phone: '',
        email: '',
        address: '',
        description: '',
      })

      setTimeout(() => setSubmitted(false), 5000)
    } catch (err) {
      console.error('[v0] Submit error:', err)
      setError('An error occurred. Please try again.')
      setIsLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="w-full max-w-md rounded-2xl bg-card p-8 text-center shadow-lg">
          <div className="flex justify-center mb-4">
            <CheckCircle2 className="h-12 w-12 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Request Submitted!
          </h2>
          <p className="text-muted-foreground mb-6">
            Thank you for your request. We&apos;ll review your details and contact you soon.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="inline-flex items-center justify-center px-6 py-2 text-sm font-medium text-primary-foreground bg-primary rounded-lg hover:bg-primary/90 transition-colors"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-2xl rounded-2xl bg-card p-8 shadow-lg md:p-12">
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
