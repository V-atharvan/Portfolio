export interface SocialItem {
  id: string;
  name: string;
  url: string;
  handle: string;
  ariaLabel: string;
  isAvailable: boolean;
}

const DEFAULT_WHATSAPP_NUMBER = '919175485845';
const DEFAULT_WHATSAPP_MESSAGE =
  'Hi Atharva, I visited your portfolio and would like to connect.';

const configuredWhatsappNumber = (
  import.meta.env.VITE_WHATSAPP_NUMBER || DEFAULT_WHATSAPP_NUMBER
).replace(/[^\d]/g, '');

const configuredWhatsappMessage =
  import.meta.env.VITE_WHATSAPP_MESSAGE || DEFAULT_WHATSAPP_MESSAGE;

export const socialConfig = {
  github: {
    id: 'github',
    name: 'GitHub',
    url: 'https://github.com/V-atharvan',
    handle: '@V-atharvan',
    ariaLabel: 'Atharva Vaddepalli GitHub profile',
    isAvailable: true,
  },
  linkedin: {
    id: 'linkedin',
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/atharva-vaddepalli',
    handle: '/in/atharva-vaddepalli',
    ariaLabel: 'Atharva Vaddepalli LinkedIn profile',
    isAvailable: true,
  },
  email: {
    id: 'email',
    name: 'Email',
    url: 'mailto:atharva.vaddepalli.dev@gmail.com',
    handle: 'atharva.vaddepalli.dev@gmail.com',
    ariaLabel: 'Send email to Atharva Vaddepalli',
    isAvailable: true,
  },
  whatsapp: {
    id: 'whatsapp',
    name: 'WhatsApp',
    phoneNumber: configuredWhatsappNumber,
    prefilledMessage: configuredWhatsappMessage,
    url: `https://wa.me/${configuredWhatsappNumber}?text=${encodeURIComponent(configuredWhatsappMessage)}`,
    handle: '+91 91754 85845',
    ariaLabel: 'Chat with Atharva Vaddepalli on WhatsApp',
    isAvailable: Boolean(configuredWhatsappNumber),
  },
};
