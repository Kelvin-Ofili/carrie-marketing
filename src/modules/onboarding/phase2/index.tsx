import { useState, ChangeEvent, FormEvent } from 'react';
import { DealershipData } from '../../../types';

interface Phase2Props {
  onNext: (data: DealershipData) => void;
  onPrev: () => void;
  initialData?: Partial<DealershipData>;
}

const Phase2 = ({ onNext, onPrev, initialData }: Phase2Props) => {
  const [formData, setFormData] = useState<DealershipData>(
    {
      dealershipName: initialData?.dealershipName || '',
      contactName: initialData?.contactName || '',
      email: initialData?.email || '',
      phone: initialData?.phone || '',
      locations: initialData?.locations || [],
      staffCapacity: initialData?.staffCapacity || '',
      inventoryRange: initialData?.inventoryRange || '',
    }
  );
  const [errors, setErrors] = useState<Partial<Record<keyof DealershipData, string>>>({});

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name as keyof DealershipData]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof DealershipData, string>> = {};
    
    if (!formData.dealershipName.trim()) {
      newErrors.dealershipName = 'Dealership name is required';
    }
    
    if (!formData.contactName.trim()) {
      newErrors.contactName = 'Contact name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[\d\s\-()]+$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onNext(formData);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <a href="#home" className="inline-block mb-8">
              <h1 className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">Carrie</h1>
            </a>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Your Dealership Info
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Let's get to know your business
            </p>
          </div>

          {/* Form Card */}
          <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 md:p-12 transition-colors">
            <div className="space-y-6">
              {/* Dealership Name */}
              <div>
                <label htmlFor="dealershipName" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Dealership Name *
                </label>
                <input
                  type="text"
                  id="dealershipName"
                  name="dealershipName"
                  value={formData.dealershipName}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg border ${
                    errors.dealershipName 
                      ? 'border-red-500 dark:border-red-400' 
                      : 'border-gray-300 dark:border-gray-600'
                  } bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition`}
                  placeholder="Acme Auto Sales"
                />
                {errors.dealershipName && (
                  <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.dealershipName}</p>
                )}
              </div>

              {/* Contact Name */}
              <div>
                <label htmlFor="contactName" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Contact Person *
                </label>
                <input
                  type="text"
                  id="contactName"
                  name="contactName"
                  value={formData.contactName}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg border ${
                    errors.contactName 
                      ? 'border-red-500 dark:border-red-400' 
                      : 'border-gray-300 dark:border-gray-600'
                  } bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition`}
                  placeholder="John Smith"
                />
                {errors.contactName && (
                  <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.contactName}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg border ${
                    errors.email 
                      ? 'border-red-500 dark:border-red-400' 
                      : 'border-gray-300 dark:border-gray-600'
                  } bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition`}
                  placeholder="john@acmeauto.com"
                />
                {errors.email && (
                  <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.email}</p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg border ${
                    errors.phone 
                      ? 'border-red-500 dark:border-red-400' 
                      : 'border-gray-300 dark:border-gray-600'
                  } bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition`}
                  placeholder="(555) 123-4567"
                />
                {errors.phone && (
                  <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.phone}</p>
                )}
              </div>

              {/* Optional Information */}
              <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Additional Information <span className="text-gray-500 text-sm font-normal">(Optional)</span>
                </h3>

                {/* Inventory Range */}
                <div className="mb-4">
                  <label htmlFor="inventoryRange" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Approximate Inventory Size
                  </label>
                  <select
                    id="inventoryRange"
                    name="inventoryRange"
                    value={formData.inventoryRange || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition"
                  >
                    <option value="">Select range...</option>
                    <option value="1-50">1-50 vehicles</option>
                    <option value="51-100">51-100 vehicles</option>
                    <option value="101-200">101-200 vehicles</option>
                    <option value="201-500">201-500 vehicles</option>
                    <option value="500+">500+ vehicles</option>
                  </select>
                </div>

                {/* Staff Capacity */}
                <div className="mb-4">
                  <label htmlFor="staffCapacity" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Number of Sales Staff
                  </label>
                  <select
                    id="staffCapacity"
                    name="staffCapacity"
                    value={formData.staffCapacity || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition"
                  >
                    <option value="">Select range...</option>
                    <option value="1-5">1-5 staff</option>
                    <option value="6-10">6-10 staff</option>
                    <option value="11-20">11-20 staff</option>
                    <option value="21-50">21-50 staff</option>
                    <option value="50+">50+ staff</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <button 
                type="button"
                onClick={onPrev}
                className="flex-1 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 px-8 py-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 transition font-semibold text-lg border-2 border-gray-300 dark:border-gray-600"
              >
                <svg className="inline-block w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 17l-5-5m0 0l5-5m-5 5h12"></path>
                </svg>
                Previous
              </button>
              <button 
                type="submit"
                className="flex-1 bg-indigo-600 dark:bg-indigo-500 text-white px-8 py-4 rounded-lg hover:bg-indigo-700 dark:hover:bg-indigo-600 transition font-semibold text-lg shadow-lg hover:shadow-xl"
              >
                Continue
                <svg className="inline-block w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                </svg>
              </button>
            </div>
          </form>

          {/* Progress Indicator */}
          <div className="mt-8 flex justify-center items-center space-x-2">
            <div className="w-3 h-3 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
            <div className="w-3 h-3 bg-indigo-600 dark:bg-indigo-400 rounded-full"></div>
            <div className="w-3 h-3 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export {Phase2};
