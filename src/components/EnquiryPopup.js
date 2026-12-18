import React, { useState } from 'react';
import { X, Phone, MessageCircle, Mail, Loader2 } from 'lucide-react';

const EnquiryPopup = ({ isOpen, onClose, onSubmit }) => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        topic: '',
        message: ''
    });
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});

    const validateForm = () => {
        const newErrors = {};
        
        if (!formData.firstName.trim()) {
            newErrors.firstName = 'First name is required';
        }
        if (!formData.lastName.trim()) {
            newErrors.lastName = 'Last name is required';
        }
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email is invalid';
        }
        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone number is required';
        } else if (!/^\d{10}$/.test(formData.phone)) {
            newErrors.phone = 'Phone number must be 10 digits';
        }
        if (!formData.topic) {
            newErrors.topic = 'Please select a topic';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }

        setLoading(true);
        try {
            await onSubmit(formData);
            // Reset form on success
            setFormData({
                firstName: '',
                lastName: '',
                email: '',
                phone: '',
                topic: '',
                message: ''
            });
            onClose();
        } catch (error) {
            console.error('Error submitting enquiry:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleQuickContact = (type) => {
        switch(type) {
            case 'call':
                window.location.href = 'tel:+919999999999';
                break;
            case 'whatsapp':
                window.open('https://wa.me/919999999999', '_blank');
                break;
            case 'email':
                window.location.href = 'mailto:info@nutrillion.one';
                break;
            default:
                break;
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-fadeIn">
            <div className="relative bg-white rounded-2xl w-full max-w-md shadow-2xl max-h-[90vh] overflow-y-auto animate-slideUp">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 h-8 w-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors z-10"
                    disabled={loading}
                >
                    <X size={18} className="text-gray-600" />
                </button>

                <form onSubmit={handleSubmit}>
                    <div className="p-7">
                        <h2 className="text-3xl font-bold text-gray-900">
                            How can we help you?
                        </h2>

                        <p className="text-gray-500 mt-2 text-sm">
                            Fill in a few details and our team will get back to you within 24 hours.
                        </p>

                        {/* Name Fields */}
                        <div className="grid grid-cols-2 gap-4 mt-6">
                            <div>
                                <label className="text-sm font-semibold text-gray-700">
                                    First Name <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    className={`mt-2 w-full border rounded-lg px-4 py-3 outline-none transition-colors ${
                                        errors.firstName 
                                            ? 'border-red-500 focus:ring-2 focus:ring-red-500' 
                                            : 'border-gray-300 focus:ring-2 focus:ring-green-500'
                                    }`}
                                    placeholder="First name"
                                    disabled={loading}
                                />
                                {errors.firstName && (
                                    <p className="mt-1 text-xs text-red-500">{errors.firstName}</p>
                                )}
                            </div>

                            <div>
                                <label className="text-sm font-semibold text-gray-700">
                                    Last Name <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    className={`mt-2 w-full border rounded-lg px-4 py-3 outline-none transition-colors ${
                                        errors.lastName 
                                            ? 'border-red-500 focus:ring-2 focus:ring-red-500' 
                                            : 'border-gray-300 focus:ring-2 focus:ring-green-500'
                                    }`}
                                    placeholder="Last name"
                                    disabled={loading}
                                />
                                {errors.lastName && (
                                    <p className="mt-1 text-xs text-red-500">{errors.lastName}</p>
                                )}
                            </div>
                        </div>

                        {/* Email */}
                        <div className="mt-5">
                            <label className="text-sm font-semibold text-gray-700">
                                Email Address <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className={`mt-2 w-full border rounded-lg px-4 py-3 outline-none transition-colors ${
                                    errors.email 
                                        ? 'border-red-500 focus:ring-2 focus:ring-red-500' 
                                        : 'border-gray-300 focus:ring-2 focus:ring-green-500'
                                }`}
                                placeholder="Enter your email"
                                disabled={loading}
                            />
                            {errors.email && (
                                <p className="mt-1 text-xs text-red-500">{errors.email}</p>
                            )}
                        </div>

                        {/* Phone + Topic */}
                        <div className="grid grid-cols-2 gap-4 mt-5">
                            <div>
                                <label className="text-sm font-semibold text-gray-700">
                                    Mobile Number <span className="text-red-500">*</span>
                                </label>
                                <div className={`flex mt-2 border rounded-lg overflow-hidden transition-colors ${
                                    errors.phone ? 'border-red-500' : 'border-gray-300'
                                }`}>
                                    <span className="px-3 flex items-center bg-gray-50 border-r text-gray-600 text-sm">
                                        +91
                                    </span>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className={`flex-1 px-3 py-3 outline-none ${
                                            errors.phone ? 'text-red-500' : ''
                                        }`}
                                        placeholder="Phone"
                                        maxLength="10"
                                        disabled={loading}
                                    />
                                </div>
                                {errors.phone && (
                                    <p className="mt-1 text-xs text-red-500">{errors.phone}</p>
                                )}
                            </div>

                            <div>
                                <label className="text-sm font-semibold text-gray-700">
                                    Inquiry Topic <span className="text-red-500">*</span>
                                </label>
                                <select
                                    name="topic"
                                    value={formData.topic}
                                    onChange={handleChange}
                                    className={`mt-2 w-full border rounded-lg px-4 py-3 outline-none transition-colors ${
                                        errors.topic 
                                            ? 'border-red-500 focus:ring-2 focus:ring-red-500' 
                                            : 'border-gray-300 focus:ring-2 focus:ring-green-500'
                                    }`}
                                    disabled={loading}
                                >
                                    <option value="">Select topic</option>
                                    <option value="course">Course Information</option>
                                    <option value="support">Technical Support</option>
                                    <option value="payment">Payment Issue</option>
                                    <option value="partnership">Partnership</option>
                                    <option value="consultation">Consultation</option>
                                    <option value="other">Other</option>
                                </select>
                                {errors.topic && (
                                    <p className="mt-1 text-xs text-red-500">{errors.topic}</p>
                                )}
                            </div>
                        </div>

                        {/* Message */}
                        <div className="mt-5">
                            <label className="text-sm font-semibold text-gray-700">
                                Message
                                <span className="text-gray-400 text-xs ml-1">(optional)</span>
                            </label>
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                rows={4}
                                className="mt-2 w-full border border-gray-300 rounded-lg px-4 py-3 outline-none resize-none focus:ring-2 focus:ring-green-500 transition-colors"
                                placeholder="Tell us a little about what you're looking for..."
                                disabled={loading}
                            />
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="mt-6 w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white py-3 rounded-lg font-semibold transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            {loading ? (
                                <>
                                    <Loader2 size={20} className="animate-spin" />
                                    Sending...
                                </>
                            ) : (
                                'Send Inquiry'
                            )}
                        </button>

                        {/* Divider */}
                        <div className="flex items-center my-6">
                            <div className="flex-1 border-t border-gray-200"></div>
                            <span className="mx-4 text-gray-400 text-sm">
                                or reach us directly
                            </span>
                            <div className="flex-1 border-t border-gray-200"></div>
                        </div>

                        {/* Quick Contact */}
                        <div className="grid grid-cols-3 gap-3">
                            <button
                                type="button"
                                onClick={() => handleQuickContact('call')}
                                className="flex flex-col items-center gap-1 border border-gray-200 rounded-lg py-3 hover:bg-gray-50 transition-colors"
                            >
                                <Phone size={18} className="text-green-600" />
                                <span className="text-xs text-gray-600">Call Us</span>
                            </button>

                            <button
                                type="button"
                                onClick={() => handleQuickContact('whatsapp')}
                                className="flex flex-col items-center gap-1 border border-gray-200 rounded-lg py-3 hover:bg-gray-50 transition-colors"
                            >
                                <MessageCircle size={18} className="text-green-600" />
                                <span className="text-xs text-gray-600">WhatsApp</span>
                            </button>

                            <button
                                type="button"
                                onClick={() => handleQuickContact('email')}
                                className="flex flex-col items-center gap-1 border border-gray-200 rounded-lg py-3 hover:bg-gray-50 transition-colors"
                            >
                                <Mail size={18} className="text-green-600" />
                                <span className="text-xs text-gray-600">Email Us</span>
                            </button>
                        </div>
                    </div>
                </form>
            </div>

            {/* Custom CSS for animations */}
            <style jsx>{`
                @keyframes fadeIn {
                    from {
                        opacity: 0;
                    }
                    to {
                        opacity: 1;
                    }
                }
                
                @keyframes slideUp {
                    from {
                        opacity: 0;
                        transform: translateY(20px) scale(0.95);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0) scale(1);
                    }
                }
                
                .animate-fadeIn {
                    animation: fadeIn 0.2s ease-out;
                }
                
                .animate-slideUp {
                    animation: slideUp 0.3s ease-out;
                }
            `}</style>
        </div>
    );
};

export default EnquiryPopup;