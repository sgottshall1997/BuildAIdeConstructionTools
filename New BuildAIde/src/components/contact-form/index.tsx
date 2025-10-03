'use client'

import React, { useState, useCallback } from 'react'
import LogoText from '@/components/logo-text'
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { z } from 'zod'

// Define the Zod schema for form validation
const contactFormSchema = z.object({
    name: z.string().min(2, { message: "Name must be at least 2 characters." }).max(50, { message: "Name must not exceed 50 characters." }),
    email: z.string().email({ message: "Invalid email address." }),
    phone: z.string().optional().refine(val => !val || /^\+?[0-9\s\-()]{7,20}$/.test(val), {
        message: "Invalid phone number format."
    }),
    subject: z.string().min(2, { message: "Subject must be at least 2 characters." }).max(100, { message: "Subject must not exceed 100 characters." }),
    message: z.string().min(10, { message: "Message must be at least 10 characters." }).max(500, { message: "Message must not exceed 500 characters." }),
});

type ContactFormInputs = z.infer<typeof contactFormSchema>;

export default function ContactForm() {
    const [formData, setFormData] = useState<ContactFormInputs>({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
    });
    const [errors, setErrors] = useState<z.ZodIssue[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submissionStatus, setSubmissionStatus] = useState<'success' | 'error' | null>(null);
    const [submissionMessage, setSubmissionMessage] = useState<string | null>(null);

    const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error for the specific field when user starts typing
        setErrors(prev => prev.filter(error => error.path[0] !== name));
        setSubmissionStatus(null); // Clear submission status on input change
        setSubmissionMessage(null);
    }, []);

    const handleSubmit = useCallback(async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmissionStatus(null);
        setSubmissionMessage(null);
        setErrors([]);

        try {
            // Validate form data
            contactFormSchema.parse(formData);

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));

            setSubmissionStatus('success');
            setSubmissionMessage("Your message has been sent successfully!");
            setFormData({ name: '', email: '', phone: '', subject: '', message: '' }); // Clear form
        } catch (error) {
            if (error instanceof z.ZodError) {
                setErrors(error.issues);
                setSubmissionStatus('error');
                setSubmissionMessage("Please correct the errors in the form.");
            } else {
                console.error("Submission error:", error);
                setSubmissionStatus('error');
                setSubmissionMessage("An unexpected error occurred. Please try again.");
            }
        } finally {
            setIsSubmitting(false);
        }
    }, [formData]);

    const getErrorMessage = (fieldName: keyof ContactFormInputs) => {
        const error = errors.find(err => err.path[0] === fieldName);
        return error ? error.message : null;
    };

    return (
        <div className='padding-container max-w-6xl mx-auto mt-[52px] mb-[50px] lg:mb-[100px] lg:mt-[103px]'>

            <div>
                <LogoText text='CONTACT DETAILS' title='Get In Touch With Us' />
            </div>

            {/* Contact Form */}
            <div className="bg-white pb-[36px] pt-[47px] md:pt-[67px] px-[28px] md:px-[47px] rounded-3xl shadow-lg mt-[30px]">
                <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5 ">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Name Input */}
                        <div>
                            <Input
                                id="name"
                                name="name"
                                placeholder="Name"
                                value={formData.name}
                                onChange={handleChange}
                                disabled={isSubmitting}
                                className={`bg-smokeWhite border-gray-200 md:pl-[20px] py-[10px] md:py-[18px] h-[36px] md:h-[46px] ${getErrorMessage('name') ? 'border-red-500' : ''}`}
                                aria-invalid={!!getErrorMessage('name')}
                                aria-describedby={getErrorMessage('name') ? 'name-error' : undefined}
                            />
                            {getErrorMessage('name') && (
                                <p id="name-error" className="mt-1 text-sm text-red-500">{getErrorMessage('name')}</p>
                            )}
                        </div>

                        {/* Email Input */}
                        <div>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="Email"
                                value={formData.email}
                                onChange={handleChange}
                                disabled={isSubmitting}
                                className={`bg-smokeWhite  md:pl-[20px] py-[10px] md:py-[18px] h-[36px] md:h-[46px] border-gray-200 ${getErrorMessage('email') ? 'border-red-500' : ''}`}
                                aria-invalid={!!getErrorMessage('email')}
                                aria-describedby={getErrorMessage('email') ? 'email-error' : undefined}
                            />
                            {getErrorMessage('email') && (
                                <p id="email-error" className="mt-1 text-sm text-red-500">{getErrorMessage('email')}</p>
                            )}
                        </div>

                        {/* Phone Input */}
                        <div>
                            <Input
                                id="phone"
                                name="phone"
                                type="tel"
                                placeholder="Phone"
                                value={formData.phone}
                                onChange={handleChange}
                                disabled={isSubmitting}
                                className={`bg-smokeWhite border-gray-200 md:pl-[20px] py-[10px] md:py-[18px] h-[36px] md:h-[46px] ${getErrorMessage('phone') ? 'border-red-500' : ''}`}
                                aria-invalid={!!getErrorMessage('phone')}
                                aria-describedby={getErrorMessage('phone') ? 'phone-error' : undefined}
                            />
                            {getErrorMessage('phone') && (
                                <p id="phone-error" className="mt-1 text-sm text-red-500">{getErrorMessage('phone')}</p>
                            )}
                        </div>

                        {/* Subject Input */}
                        <div>
                            <Input
                                id="subject"
                                name="subject"
                                placeholder="Subject"
                                value={formData.subject}
                                onChange={handleChange}
                                disabled={isSubmitting}
                                className={`bg-smokeWhite border-gray-200 md:pl-[20px] py-[10px] md:py-[18px] h-[36px] md:h-[46px] ${getErrorMessage('subject') ? 'border-red-500' : ''}`}
                                aria-invalid={!!getErrorMessage('subject')}
                                aria-describedby={getErrorMessage('subject') ? 'subject-error' : undefined}
                            />
                            {getErrorMessage('subject') && (
                                <p id="subject-error" className="mt-1 text-sm text-red-500">{getErrorMessage('subject')}</p>
                            )}
                        </div>
                    </div>

                    {/* Message Textarea */}
                    <div className="md:col-span-2">
                        <Textarea
                            id="message"
                            name="message"
                            placeholder="Your Message..."
                            // rows={10}
                            value={formData.message}
                            onChange={handleChange}
                            disabled={isSubmitting}
                            className={`bg-smokeWhite border-gray-200 p-4 h-[150px] lg:h-[256px] ${getErrorMessage('message') ? 'border-red-500' : ''}`}
                            aria-invalid={!!getErrorMessage('message')}
                            aria-describedby={getErrorMessage('message') ? 'message-error' : undefined}
                        />
                        {getErrorMessage('message') && (
                            <p id="message-error" className="mt-1 text-sm text-red-500">{getErrorMessage('message')}</p>
                        )}
                    </div>

                    {/* Submit Button */}
                    <div className="flex justify-center pt-2">
                        <Button
                            type="submit"
                            className="w-full md:w-auto px-8 py-3 bg-royalBlue hover:bg-blue-700 text-white rounded-full font-semibold"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? 'Submitting...' : 'Submit Now'}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    )
}
