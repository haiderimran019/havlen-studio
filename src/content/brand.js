// Site-wide facts and links. Wording on pages is the author's own.

export const brand = {
  name: 'Havlen',
  description:
    'Havlen puts an AI assistant on your WhatsApp that answers customers, records orders and payments, and chases what is still owed — while you see it all on your phone.',
  city: 'Islamabad, Pakistan',

  phoneDisplay: '+92 340 2152456',
  phoneTel: '+923402152456',
  whatsapp: '923402152456',
  email: 'thehaiderimran19@gmail.com',

  canonical: 'https://havlen-studio.vercel.app',
  formsubmitEndpoint: 'https://formsubmit.co/ajax/thehaiderimran19@gmail.com',

  linkedin: {
    company: 'https://www.linkedin.com/company/havlen/',
    haider: 'https://www.linkedin.com/in/haider-imran-558010423/',
    hafi: 'https://www.linkedin.com/in/muhammad-hafi-b37193222/',
  },

  googleVerification: 'Czr5f_6tCuk8dYSloTBQW2jCnIuyqKQX_i5np-OVB4M',
};

export const waGeneral = "Assalam o alaikum, I'd like a free demo from Havlen.";
export const waFaq = "Assalam o alaikum, I have a question about Havlen.";

export function waUrl(message) {
  return `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const ctaLabel = 'Book a free demo on WhatsApp';
