'use client';

import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useState } from 'react';
import Navbar from '../navbar';
import Footer from '../components/footer';

const templates = [
  {
    id: 'modern',
    title: 'Modern Template',
    description: 'Clean and bold layout for professional use.',
    previewImage: '/templates/ModernTemplate.png',
    tags: ['Professional', 'Bold', 'Corporate'],
    color: 'from-blue-500 to-purple-600'
  },
  {
    id: 'classic',
    title: 'Classic Template',
    description: 'Traditional invoice format with clear lines.',
    previewImage: '/templates/ClassicTemplate.png',
    tags: ['Traditional', 'Formal', 'Business'],
    color: 'from-emerald-500 to-teal-600'
  },
  {
    id: 'minimal',
    title: 'Minimal Template',
    description: 'Simple and minimal design with focus on clarity.',
    previewImage: '/templates/MinimalTemplate.png',
    tags: ['Clean', 'Simple', 'Elegant'],
    color: 'from-orange-500 to-red-600'
  },
];

export default function TemplatesPage() {
  const router = useRouter();
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelectedTemplate(id);
    localStorage.setItem('selectedTemplate', id);
    
    // Add a slight delay for visual feedback
    setTimeout(() => {
      router.push('/editor');
    }, 300);
  };

  const handleRequestCustom = () => {
    router.push('/request');
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen relative overflow-hidden">
        {/* Enhanced Background with Animated Gradients */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-100 via-orange-50 to-yellow-100 dark:from-zinc-900 dark:via-zinc-800 dark:to-zinc-900" />
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent dark:via-white/5" />
          
          {/* Animated Background Elements */}
          <motion.div
            animate={{ 
              x: [0, 100, 0],
              y: [0, -100, 0],
              rotate: [0, 180, 360] 
            }}
            transition={{ 
              duration: 20, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-xl"
          />
          <motion.div
            animate={{ 
              x: [0, -150, 0],
              y: [0, 100, 0],
              rotate: [360, 180, 0] 
            }}
            transition={{ 
              duration: 25, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="absolute bottom-20 right-20 w-40 h-40 bg-gradient-to-br from-orange-400/20 to-red-400/20 rounded-full blur-xl"
          />
        </div>
        
        {/* Content Layer */}
        <div className="relative z-10 px-6 py-16 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-block mb-6"
            >
              <div className="text-6xl mb-4">🎨</div>
            </motion.div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black mb-6 bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 dark:from-white dark:via-blue-100 dark:to-purple-100 bg-clip-text text-transparent leading-tight">
              Choose Your Perfect
              <br />
              <span className="text-4xl sm:text-5xl lg:text-6xl">Invoice Template</span>
            </h1>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-gray-700 dark:text-gray-300 font-light max-w-2xl mx-auto leading-relaxed"
            >
              Select from our carefully crafted templates to create stunning, professional invoices that reflect your brand.
            </motion.p>
          </motion.div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {templates.map((template, i) => (
              <motion.div
                key={template.id}
                initial={{ opacity: 0, y: 60, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  duration: 0.6, 
                  delay: i * 0.15,
                  ease: "easeOut"
                }}
                viewport={{ once: true }}
                className="group relative"
              >
                {/* Card Container */}
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  onClick={() => handleSelect(template.id)}
                  className={`relative bg-white dark:bg-zinc-900/80 backdrop-blur-sm border border-gray-200 dark:border-zinc-700 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden ${
                    selectedTemplate === template.id ? 'ring-4 ring-blue-500 ring-opacity-50' : ''
                  }`}
                >
                  {/* Gradient Border Effect */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${template.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl`} />
                  <div className="absolute inset-[2px] bg-white dark:bg-zinc-900 rounded-3xl" />
                  
                  {/* Content */}
                  <div className="relative p-6">
                    {/* Preview Image */}
                    <div className="relative mb-6">
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        className="relative overflow-hidden rounded-2xl"
                      >
                        <Image
                          src={template.previewImage}
                          alt={template.title}
                          width={450}
                          height={250}
                          className="object-cover w-full h-56 border border-gray-100 dark:border-zinc-700"
                          unoptimized
                        />
                        
                        {/* Overlay on Hover */}
                        <motion.div
                          initial={{ opacity: 0 }}
                          whileHover={{ opacity: 1 }}
                          className="absolute inset-0 bg-black/10 backdrop-blur-[1px] flex items-center justify-center"
                        >
                          <motion.div
                            initial={{ scale: 0 }}
                            whileHover={{ scale: 1 }}
                            transition={{ delay: 0.1 }}
                            className="bg-white/90 dark:bg-zinc-900/90 px-4 py-2 rounded-full text-sm font-semibold text-gray-900 dark:text-white shadow-lg"
                          >
                            Preview Template
                          </motion.div>
                        </motion.div>
                      </motion.div>
                      
                      {/* Selection Indicator */}
                      {selectedTemplate === template.id && (
                        <motion.div
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center shadow-lg"
                        >
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                          </svg>
                        </motion.div>
                      )}
                    </div>

                    {/* Template Info */}
                    <div className="mb-4">
                      <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {template.title}
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                        {template.description}
                      </p>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {template.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-gray-100 dark:bg-zinc-800 text-gray-700 dark:text-gray-300 text-xs font-medium rounded-full border border-gray-200 dark:border-zinc-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Action Button */}
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelect(template.id);
                      }}
                      className={`w-full py-3 px-6 rounded-xl font-semibold transition-all duration-300 shadow-md hover:shadow-lg ${
                        selectedTemplate === template.id
                          ? 'bg-green-500 text-white'
                          : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white'
                      }`}
                    >
                      {selectedTemplate === template.id ? (
                        <motion.span
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="flex items-center justify-center gap-2"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                          </svg>
                          Selected
                        </motion.span>
                      ) : (
                        'Use This Template'
                      )}
                    </motion.button>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Need something different?
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleRequestCustom}
              className="px-8 py-3 border-2 border-gray-300 dark:border-zinc-600 text-gray-700 dark:text-gray-300 font-semibold rounded-xl hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all"
            >
              Request Custom Template
            </motion.button>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
}