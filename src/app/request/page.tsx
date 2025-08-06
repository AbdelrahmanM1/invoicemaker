'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../navbar';
import Footer from '../components/footer';
import emailjs from '@emailjs/browser';

interface FormData {
  name: string;
  email: string;
  company: string;
  templateStyle: string;
  colorScheme: string;
  customDesignDescription: string;
  customColors: string;
  industry: string;
  specificRequirements: string;
  referenceImages: string;
  budget: string;
  timeline: string;
  additionalNotes: string;
}

const templateStyles = [
  'Modern & Minimalist',
  'Classic & Traditional',
  'Creative & Artistic',
  'Corporate & Professional',
  'Vintage & Retro',
  'Futuristic & Tech',
  'Custom Design'
];

const colorSchemes = [
  'Blue & White',
  'Black & White',
  'Green & White',
  'Red & White',
  'Purple & White',
  'Orange & White',
  'Multicolor',
  'Custom Colors'
];

const budgetRanges = [
  'Under $50',
  '$50 - $100',
  '$100 - $200',
  '$200 - $500',
  '$500+',
  'Let\'s discuss'
];

const timelines = [
  'ASAP (Rush)',
  '1 Week',
  '2 Weeks',
  '1 Month',
  '2+ Months',
  'Flexible'
];

export default function RequestTemplatePage() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    company: '',
    templateStyle: '',
    colorScheme: '',
    customDesignDescription: '',
    customColors: '',
    industry: '',
    specificRequirements: '',
    referenceImages: '',
    budget: '',
    timeline: '',
    additionalNotes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  // Initialize EmailJS
  useEffect(() => {
    emailjs.init(process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || '');
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Prepare template parameters for EmailJS
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        company: formData.company,
        template_style: formData.templateStyle,
        color_scheme: formData.colorScheme,
        custom_design: formData.customDesignDescription,
        custom_colors: formData.customColors,
        industry: formData.industry,
        requirements: formData.specificRequirements,
        references: formData.referenceImages,
        budget: formData.budget,
        timeline: formData.timeline,
        notes: formData.additionalNotes,
        to_email: 'abdelrahmanmoharram.dev@gmail.com'
      };

      // Send email using EmailJS
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || '',
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || '',
        templateParams
      );

      setSubmitStatus('success');
      
      // Reset form after successful submission
      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          company: '',
          templateStyle: '',
          colorScheme: '',
          customDesignDescription: '',
          customColors: '',
          industry: '',
          specificRequirements: '',
          referenceImages: '',
          budget: '',
          timeline: '',
          additionalNotes: ''
        });
        setSubmitStatus('idle');
      }, 3000);

    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 dark:from-zinc-900 dark:via-zinc-800 dark:to-zinc-900" />
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent dark:via-white/5" />
          
          {/* Animated Background Elements */}
          <motion.div
            animate={{ 
              x: [0, 100, 0],
              y: [0, -50, 0],
              rotate: [0, 90, 180] 
            }}
            transition={{ 
              duration: 15, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="absolute top-20 left-10 w-24 h-24 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-xl"
          />
          <motion.div
            animate={{ 
              x: [0, -80, 0],
              y: [0, 60, 0],
              rotate: [180, 90, 0] 
            }}
            transition={{ 
              duration: 18, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="absolute bottom-32 right-16 w-32 h-32 bg-gradient-to-br from-indigo-400/20 to-blue-400/20 rounded-full blur-xl"
          />
        </div>

        {/* Content */}
        <div className="relative z-10 px-6 py-16 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center mb-12"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-block mb-6"
            >
              <div className="text-6xl mb-4">✨</div>
            </motion.div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6 bg-gradient-to-r from-purple-900 via-indigo-900 to-blue-900 dark:from-purple-100 dark:via-indigo-100 dark:to-blue-100 bg-clip-text text-transparent leading-tight">
              Request Custom Template
            </h1>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-lg text-gray-700 dark:text-gray-300 font-light max-w-2xl mx-auto leading-relaxed"
            >
              Tell us about your vision and we will create a unique invoice template that perfectly matches your brand and requirements.
            </motion.p>
          </motion.div>

          {/* Success/Error Messages */}
          {submitStatus === 'success' && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 p-4 bg-green-100 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl"
            >
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                <p className="text-green-800 dark:text-green-200 font-medium">
                  Request submitted successfully! We will get back to you soon.
                </p>
              </div>
            </motion.div>
          )}

          {submitStatus === 'error' && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 p-4 bg-red-100 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl"
            >
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
                <p className="text-red-800 dark:text-red-200 font-medium">
                  Something went wrong. Please try again or contact us directly.
                </p>
              </div>
            </motion.div>
          )}

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white dark:bg-zinc-900/80 backdrop-blur-sm border border-gray-200 dark:border-zinc-700 rounded-3xl shadow-xl p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Contact Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-gray-900 dark:text-white"
                    placeholder="Your full name"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-gray-900 dark:text-white"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="company" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                    Company/Organization
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-gray-900 dark:text-white"
                    placeholder="Your company name"
                  />
                </div>

                <div>
                  <label htmlFor="industry" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                    Industry/Field
                  </label>
                  <input
                    type="text"
                    id="industry"
                    name="industry"
                    value={formData.industry}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-gray-900 dark:text-white"
                    placeholder="e.g., Healthcare, Tech, Consulting"
                  />
                </div>
              </div>

              {/* Template Preferences */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="templateStyle" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                    Preferred Template Style *
                  </label>
                  <select
                    id="templateStyle"
                    name="templateStyle"
                    value={formData.templateStyle}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-gray-900 dark:text-white"
                  >
                    <option value="">Select a style</option>
                    {templateStyles.map((style) => (
                      <option key={style} value={style}>{style}</option>
                    ))}
                  </select>
                  
                  {/* Custom Design Description */}
                  {formData.templateStyle === 'Custom Design' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      transition={{ duration: 0.3 }}
                      className="mt-4"
                    >
                      <label htmlFor="customDesignDescription" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Describe Your Custom Design *
                      </label>
                      <textarea
                        id="customDesignDescription"
                        name="customDesignDescription"
                        value={formData.customDesignDescription}
                        onChange={handleInputChange}
                        required
                        rows={3}
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-gray-900 dark:text-white resize-none"
                        placeholder="Describe your custom design requirements in detail"
                      />
                    </motion.div>
                  )}
                </div>

                <div>
                  <label htmlFor="colorScheme" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                    Color Scheme *
                  </label>
                  <select
                    id="colorScheme"
                    name="colorScheme"
                    value={formData.colorScheme}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-gray-900 dark:text-white"
                  >
                    <option value="">Select colors</option>
                    {colorSchemes.map((scheme) => (
                      <option key={scheme} value={scheme}>{scheme}</option>
                    ))}
                  </select>
                  
                  {/* Custom Colors Input */}
                  {formData.colorScheme === 'Custom Colors' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      transition={{ duration: 0.3 }}
                      className="mt-4"
                    >
                      <label htmlFor="customColors" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Specify Your Custom Colors *
                      </label>
                      <input
                        type="text"
                        id="customColors"
                        name="customColors"
                        value={formData.customColors}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-gray-900 dark:text-white"
                        placeholder="e.g., #FF5733 (primary), #33FF57 (secondary)"
                      />
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        Provide color codes (hex, RGB) or descriptive names
                      </p>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Project Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="budget" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                    Budget Range
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-gray-900 dark:text-white"
                  >
                    <option value="">Select budget range</option>
                    {budgetRanges.map((range) => (
                      <option key={range} value={range}>{range}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="timeline" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                    Timeline
                  </label>
                  <select
                    id="timeline"
                    name="timeline"
                    value={formData.timeline}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-gray-900 dark:text-white"
                  >
                    <option value="">Select timeline</option>
                    {timelines.map((time) => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Detailed Requirements */}
              <div>
                <label htmlFor="specificRequirements" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                  Specific Requirements *
                </label>
                <textarea
                  id="specificRequirements"
                  name="specificRequirements"
                  value={formData.specificRequirements}
                  onChange={handleInputChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-gray-900 dark:text-white resize-none"
                  placeholder="Describe your specific needs, features you want included, layout preferences, etc."
                />
              </div>

              <div>
                <label htmlFor="referenceImages" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                  Reference Images/Links
                </label>
                <textarea
                  id="referenceImages"
                  name="referenceImages"
                  value={formData.referenceImages}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-gray-900 dark:text-white resize-none"
                  placeholder="Share any links to designs you like, or describe visual references"
                />
              </div>

              <div>
                <label htmlFor="additionalNotes" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                  Additional Notes
                </label>
                <textarea
                  id="additionalNotes"
                  name="additionalNotes"
                  value={formData.additionalNotes}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-gray-900 dark:text-white resize-none"
                  placeholder="Any other information that might help us create the perfect template for you"
                />
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 px-8 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Submitting Request...
                  </span>
                ) : (
                  'Submit Custom Template Request'
                )}
              </motion.button>
            </form>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-8 pt-6 border-t border-gray-200 dark:border-zinc-700 text-center"
            >
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Have questions? Contact us directly:
              </p>
              <a
                href="mailto:abdelrahmanmoharram.dev@gmail.com"
                className="text-purple-600 dark:text-purple-400 hover:text-purple-800 dark:hover:text-purple-300 font-medium transition-colors"
              >
                abdelrahmanmoharram.dev@gmail.com
              </a>
            </motion.div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
}