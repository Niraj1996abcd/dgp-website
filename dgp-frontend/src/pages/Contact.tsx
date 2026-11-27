import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="section-title text-center">Contact Us</h1>
      <p className="mt-2 text-center text-gray-500 dark:text-gray-400">We'd love to hear from you</p>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-primary-50 p-3 text-primary-600">
              <Phone size={22} />
            </div>
            <div>
              <h3 className="font-semibold">Phone</h3>
              <a href="tel:+918969668638" className="text-gray-600 dark:text-gray-300 hover:text-primary-600">+91 896966 8638</a>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-primary-50 p-3 text-primary-600">
              <Mail size={22} />
            </div>
            <div>
              <h3 className="font-semibold">Email</h3>
              <a href="mailto:hello@desigiftportal.com" className="text-gray-600 dark:text-gray-300 hover:text-primary-600">hello@desigiftportal.com</a>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-primary-50 p-3 text-primary-600">
              <MapPin size={22} />
            </div>
            <div>
              <h3 className="font-semibold">Service Areas</h3>
              <p className="text-gray-600 dark:text-gray-300">Delhi NCR • Mumbai • Bangalore • Hyderabad • All India shipping</p>
            </div>
          </div>
        </div>

        <form className="card space-y-4 p-6" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="mb-1 block text-sm font-medium">Name</label>
            <input className="input" placeholder="Your name" required />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Email</label>
            <input type="email" className="input" placeholder="you@example.com" required />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Message</label>
            <textarea className="input min-h-[120px]" placeholder="How can we help?" required />
          </div>
          <button type="submit" className="btn-primary w-full">Send Message</button>
        </form>
      </div>
    </div>
  );
}
