import SharedHero from '@/sections/shared-hero/shared-hero'
import React from 'react'
import image from '@/assets/image/contact-us.png';
import EarlyAccess from '@/components/early-access';
import Footer from '@/sections/home-new/footer';
import ContactForm from '@/components/contact-form';
const ContactUs = () => {
    return (
        <div>
            <SharedHero image={image} title={'Contact Us'} path="Home / Contact Us" />
            <ContactForm />
            <EarlyAccess />
            <Footer />
        </div>
    )
}

export default ContactUs