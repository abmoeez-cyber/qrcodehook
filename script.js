/**
 * QRHOOK - Premium Dynamic QR Code SaaS Studio
 * Main Application Script (Vanilla JavaScript with Supabase + LocalMock Auth)
 */

// ==================================================
// OWNER ACCOUNT SYSTEM CONFIGURATION
// ==================================================
// Constant defining the email address of the Owner
const OWNER_EMAIL = 'owner@gmail.com';
// ==================================================

// Canvas roundRect Polyfill for Older Browsers
if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype.roundRect) {
  CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
    if (typeof r === 'undefined') r = 0;
    if (Array.isArray(r)) r = r[0] || 0; 
    if (w < 2 * r) r = w / 2;
    if (h < 2 * r) r = h / 2;
    this.beginPath();
    this.moveTo(x + r, y);
    this.arcTo(x + w, y, x + w, y + h, r);
    this.arcTo(x + w, y + h, x, y + h, r);
    this.arcTo(x, y + h, x, y, r);
    this.arcTo(x, y, x + w, y, r);
    this.closePath();
    return this;
  };
}

document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================
  // BRAND LOGO DATABASE (Inline accurate SVGs)
  // ==========================================
  const BRANDS = [
    {
      id: 'instagram',
      name: 'Instagram',
      color: '#E1306C',
      svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="ig-grad" cx="30%" cy="107%" r="150%"><stop offset="0%" stop-color="#fdf497"/><stop offset="5%" stop-color="#fdf497"/><stop offset="45%" stop-color="#fd5949"/><stop offset="60%" stop-color="#d6249f"/><stop offset="100%" stop-color="#285AEB"/></radialGradient></defs><rect width="24" height="24" rx="6" fill="url(#ig-grad)"/><rect x="5" y="5" width="14" height="14" rx="4" fill="none" stroke="#ffffff" stroke-width="1.8"/><circle cx="12" cy="12" r="3" fill="none" stroke="#ffffff" stroke-width="1.8"/><circle cx="17" cy="7" r="0.8" fill="#ffffff"/></svg>`
    },
    {
      id: 'facebook',
      name: 'Facebook',
      color: '#1877F2',
      svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="6" fill="#1877F2"/><path d="M15 12h-3v9H9v-9H7V9h2V7.5C9 5.02 10.5 3 13.5 3H16v3h-1.5C13.7 6 13.5 6.2 13.5 6.8V9h2.5l-1 3z" fill="#ffffff"/></svg>`
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      color: '#25D366',
      svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="6" fill="#25D366"/><path d="M12 4.5c-4.1 0-7.5 3.4-7.5 7.5 0 1.3.3 2.6 1 3.7L4.5 19.5l4-1c1 .6 2.3.9 3.5.9 4.1 0 7.5-3.4 7.5-7.5s-3.4-7.4-7.5-7.4zm4 10.6c-.2.6-1.1 1.1-1.6 1.1-1.3.1-2.9-.5-4.9-2.5S6.9 9.8 7 8.5c0-.6.5-1.4 1.1-1.6.2-.1.4-.1.5-.1s.3 0 .4.1c.1.1.3.5.4.7.1.1.1.3 0 .4-.1.2-.2.3-.3.4l-.3.3c-.1.1-.1.2.1.4.6 1.1 1.5 1.9 2.6 2.4.2.1.3.1.4-.1.1-.2.6-.7.7-.9.1-.2.3-.1.5-.1.2.1 1.2.6 1.4.7.2.1.3.2.4.3 0 .3-.1 1-.3 1.4z" fill="#ffffff"/></svg>`
    },
    {
      id: 'tiktok',
      name: 'TikTok',
      color: '#000000',
      svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="6" fill="#000000"/><path d="M16.6 7.5A4.5 4.5 0 0 1 13 4.5v7.8a2.7 2.7 0 1 1-2.7-2.7h.4V6H10a5.2 5.2 0 1 0 5.2 5.2V7.7a4.5 4.5 0 0 0 1.4-.2z" fill="#ffffff"/></svg>`
    },
    {
      id: 'youtube',
      name: 'YouTube',
      color: '#FF0000',
      svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="6" fill="#FF0000"/><polygon points="9.5,7.5 16,12 9.5,16.5" fill="#ffffff"/></svg>`
    },
    {
      id: 'telegram',
      name: 'Telegram',
      color: '#229ED9',
      svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="6" fill="#229ED9"/><path d="M18.8 6.2L4.5 11.7c-.9.3-.9.9-.2 1.1l3.7 1.1 8.5-5.4c.4-.3.8-.1.5.2l-6.9 6.2v2.9c.3 0 .4-.1.6-.3l1.7-1.7 3.5 2.6c.6.4 1.1.2 1.3-.5l2.3-10.7c.3-.8-.3-1.3-1-1z" fill="#ffffff"/></svg>`
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      color: '#0077B5',
      svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="6" fill="#0077B5"/><rect x="5.5" y="10" width="3" height="8.5" fill="#ffffff"/><circle cx="7" cy="6.5" r="1.7" fill="#ffffff"/><path d="M12.5 10v1.2c.4-.7 1.3-1.4 2.5-1.4 2.7 0 3.2 1.8 3.2 4.1v4.6h-3.1v-4.2c0-1-.3-1.7-1.2-1.7-.7 0-1.2.5-1.4 1v4.9H9.4V10h3.1z" fill="#ffffff"/></svg>`
    },
    {
      id: 'x',
      name: 'X (Twitter)',
      color: '#000000',
      svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="6" fill="#000000"/><path d="M17.5 5h1.9l-4.1 4.7L20.1 19h-3.8l-3-3.9L9.9 19H8l4.3-5L7.9 5h3.9l2.7 3.6L17.5 5zm-.7 12.8h1.1L10.3 6.1H9.2l7.6 11.7z" fill="#ffffff"/></svg>`
    },
    {
      id: 'snapchat',
      name: 'Snapchat',
      color: '#FFFC00',
      svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="6" fill="#FFFC00"/><path d="M12 5.5c-2.3 0-3.6 1.8-3.6 3.6 0 .5.2.9.2 1.3 0 .4-.6.9-.9 1.1-.3.2-.5.5-.3.8.2.2.8.3 1.1.1.3-.2.6-.5.9-.6.2 1 .8 1.9 1.9 2 .2 0 .3.2.3.4s-.5.9-.7 1.2c-.3.4-.6.9-.3 1.2.3.3 1.1 0 1.4-.3.3-.3.4-.7.4-.9s.1-.4.3-.4c1.1-.1 1.7-1 1.9-2 .3.1.6.4.9.6.3.2.9.1 1.1-.1.2-.3 0-.6-.3-.8-.3-.2-.9-.7-.9-1.1 0-.4.2-.8.2-1.3C15.6 7.3 14.3 5.5 12 5.5z" fill="#ffffff" stroke="#000000" stroke-width="0.8"/></svg>`
    },
    {
      id: 'pinterest',
      name: 'Pinterest',
      color: '#BD081C',
      svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="6" fill="#BD081C"/><path d="M12 4.5c-4.1 0-7.5 3.4-7.5 7.5 0 3.2 2 5.9 4.8 6.9-.1-.6-.1-1.3.1-1.9l1-4.2s-.3-.5-.3-1.3c0-1.2.7-2.1 1.6-2.1.7 0 1.1.5 1.1 1.2 0 .8-.5 1.9-.7 3-.2.9.4 1.6 1.3 1.6 1.6 0 2.7-2 2.7-4.4 0-1.9-1.3-3.2-3.5-3.2-2.5 0-4.1 1.9-4.1 4 0 .7.2 1.3.6 1.7.1.1.1.2 0 .3l-.2.9c0 .1-.1.2-.2.1-1.1-.5-1.6-1.8-1.6-3.2 0-2.6 2.2-5 5.7-5 3 0 5 2.1 5 4.6 0 3.1-1.7 5.3-4.2 5.3-.8 0-1.6-.5-1.9-.9l-.5 2c-.2.8-.6 1.6-.9 2.1 1 .3 2.1.4 3.2.4 4.1 0 7.5-3.4 7.5-7.5S16.1 4.5 12 4.5z" fill="#ffffff"/></svg>`
    },
    {
      id: 'spotify',
      name: 'Spotify',
      color: '#1DB954',
      svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="6" fill="#1DB954"/><path d="M16.8 16c-.2.3-.6.4-.9.2-2-1.2-4.5-1.5-7.5-.8-.3.1-.7-.1-.8-.4s.1-.7.4-.8c3.3-.8 6.1-.4 8.3.9.4.2.5.6.5.9zm1.2-3c-.3.4-.8.5-1.2.3-2.3-1.4-5.8-1.8-8.5-1-.5.1-.9-.2-1-.7s.2-.9.7-1c3.1-.9 7 1.3 7 1.3l.5.2c1.3.8 1.6 2 1.3 2.9zm.1-3.2C15 8 10 7.8 7 8.7c-.5.2-1.1-.1-1.3-.7-.2-.5.1-1.1.7-1.3C10.1 5.6 15.6 5.8 19 7.8c.5.3.6.9.3 1.4-.2.5-.8.7-1.2.6z" fill="#ffffff"/></svg>`
    },
    {
      id: 'discord',
      name: 'Discord',
      color: '#5865F2',
      svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="6" fill="#5865F2"/><path d="M17.3 8.3s-1.2-.9-2.7-1l-.1.3c1.3.4 2.1.9 2.1.9s-1.1-.6-3-.9c-.8-.1-1.7-.1-2.6.1-1.2.2-2.3.6-2.3.6s.8-.5 2-.9l-.1-.3c-1.5.1-2.7 1-2.7 1s-1.1 2.2-1.1 5c1 1.3 2.6 1.4 2.6 1.4l.5-.7c-.9-.3-1.5-.8-1.5-.8s.1 0 .2.1c1.2.5 2.5.8 3.8.8.8 0 1.6-.1 2.4-.3.5-.1 1.1-.3 1.6-.6 0 0-.5.5-1.4.8l.5.7s1.6-.1 2.6-1.4c.1-2.8-.9-5-.9-5zm-7.1 4.5c-.6 0-1.1-.5-1.1-1.1s.5-1.1 1.1-1.1 1.1.5 1.1 1.1-.5 1.1-1.1 1.1zm3.6 0c-.6 0-1.1-.5-1.1-1.1s.5-1.1 1.1-1.1 1.1.5 1.1 1.1-.5 1.1-1.1 1.1z" fill="#ffffff"/></svg>`
    },
    {
      id: 'reddit',
      name: 'Reddit',
      color: '#FF4500',
      svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="6" fill="#FF4500"/><path d="M18.5 11.5c0-.8-.7-1.5-1.5-1.5-.3 0-.6.1-.9.3-1-.7-2.3-1.2-3.8-1.3l.8-2.6 2.2.5c0 .6.5 1.1 1.1 1.1.6 0 1.1-.5 1.1-1.1s-.5-1.1-1.1-1.1c-.5 0-.9.3-1 .8l-2.4-.5c-.1 0-.3.1-.3.2l-.9 3c-1.5 0-2.8.5-3.8 1.3-.3-.2-.6-.3-.9-.3-.8 0-1.5.7-1.5 1.5 0 .6.3 1.1.8 1.3v.1c0 2.2 2.6 4 5.8 4s5.8-1.8 5.8-4v-.1c.5-.2.8-.7.8-1.3zm-8.3.6c.4 0 .8.4.8.8s-.4.8-.8.8-.8-.4-.8-.8.4-.8.8-.8zm4.7 2.4c-.6.6-1.7.6-2.3 0-.1-.1-.1-.3 0-.4.1-.1.3-.1.4 0 .4.4 1.1.4 1.5 0 .1-.1.3-.1.4 0 .1.1.1.3 0 .4zm-.2-1.6c.4 0 .8.4.8.8s-.4.8-.8.8-.8-.4-.8-.8.4-.8.8-.8z" fill="#ffffff"/></svg>`
    },
    {
      id: 'twitch',
      name: 'Twitch',
      color: '#9146FF',
      svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="6" fill="#9146FF"/><path d="M5.5 5.5l1.3 4h2.7v5.3h2l1.3 1.4 1.4-1.4h2.7L18.5 9V5.5H5.5zm11.5 3l-1.5 3.5h-2.5L11.5 14v-2h-2V7H17v1.5zm-3.5.5h-1.2v2h1.2V9zm2.5 0h-1.2v2h1.2V9z" fill="#ffffff"/></svg>`
    },
    {
      id: 'threads',
      name: 'Threads',
      color: '#000000',
      svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="6" fill="#000000"/><path d="M12.5 15.5c-1.8 0-3-1.1-3-2.7 0-1.8 1.2-2.8 3-2.8 1.5 0 2.4.8 2.6 1.7H13.6c-.1-.4-.6-.7-1.1-.7-.8 0-1.4.5-1.4 1.6v.4c0 1 .5 1.6 1.4 1.6.6 0 1-.3 1.1-.7h1.5c-.2 1-.1 1.6-2.6 1.6zm4.3-3c0-4-3-6-6.8-6S4.5 9.5 4.5 12.5s3.2 6 7 6c2 0 3.8-.5 5-1.5V15c-.9.7-2.3 1.2-3.8 1.2-3 0-5.4-1.9-5.4-4.7s2.4-4.8 5.4-4.8 5.2 1.6 5.2 4.7v.5c0 1.2-.5 1.6-1 1.6s-.9-.4-.9-1.2v-2.6h-1v2.8c0 1.6.8 2.2 1.8 2.2 1.3 0 2.1-.9 2.1-2.8v-.5z" fill="#ffffff"/></svg>`
    },
    {
      id: 'google',
      name: 'Google',
      color: '#4285F4',
      svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="6" fill="#ffffff"/><path d="M19.6 12.2c0-.6-.1-1.2-.2-1.7H12v3.3h4.3c-.2 1-.8 1.8-1.6 2.3v1.9h2.6c1.5-1.4 2.3-3.5 2.3-5.8z" fill="#4285F4"/><path d="M12 20c2.2 0 4-1.7 5.3-2.6l-2.6-1.9c-.7.5-1.6.8-2.7.8-2.1 0-3.9-1.4-4.5-3.3H4.8v2.1c1.4 2.8 4.2 5 7.2 5z" fill="#34A853"/><path d="M7.5 13c-.2-.5-.3-1-.3-1.5s.1-1 .3-1.5V7.9H4.8c-.8 1.5-1.2 3.2-1.2 4.6s.4 3.1 1.2 4.6l2.7-2.1z" fill="#FBBC05"/><path d="M12 7.2c1.2 0 2.3.4 3.1 1.2l2.3-2.3C16 4.9 14.2 4 12 4c-3 0-5.8 2.2-7.2 5l2.7 2.1c.6-1.9 2.4-3.9 4.5-3.9z" fill="#EA4335"/></svg>`
    },
    {
      id: 'gmail',
      name: 'Gmail',
      color: '#EA4335',
      svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="6" fill="#ffffff"/><path d="M4.5 17.5v-10l7.5 5 7.5-5v10" fill="none" stroke="#EA4335" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M4.5 7.5l7.5 5 7.5-5" fill="none" stroke="#EA4335" stroke-width="2" stroke-linejoin="round"/></svg>`
    },
    {
      id: 'maps',
      name: 'Google Maps',
      color: '#34A853',
      svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="6" fill="#ffffff"/><path d="M12 3a6 6 0 0 0-6 6c0 4.5 6 12 6 12s6-7.5 6-12a6 6 0 0 0-6-6zm0 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4z" fill="#EA4335"/></svg>`
    },
    {
      id: 'reviews',
      name: 'Google Reviews',
      color: '#FBBC05',
      svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="6" fill="#0B1020" stroke="rgba(255,255,255,0.1)" stroke-width="1"/><polygon points="12,4.5 14.5,9.5 20,10.2 16,14.2 17,19.5 12,17 7,19.5 8,14.2 4,10.2 9.5,9.5" fill="#FBBC05"/></svg>`
    }
  ];

  // ==========================================
  // TEMPLATES CONFIG
  // ==========================================
  const TEMPLATES = [
    {
      name: 'Restaurant Menu',
      desc: 'Beautiful warm bubble style with Google reviews',
      badge: 'Popular',
      icon: '🍽️',
      config: {
        type: 'url',
        data: { url: 'https://myrestaurant.com/menu' },
        design: {
          shape: 'bubble',
          eyeframe: 'circle',
          eyeball: 'circle',
          fillType: 'linear',
          colorFg: '#F56565',
          colorFg2: '#ED64A6',
          colorBg: '#050816',
          gradientAngle: '45',
          transparent: false
        },
        logo: 'reviews',
        logoSize: 12,
        logoMode: 'embedded'
      }
    },
    {
      name: 'WiFi Guest Access',
      desc: 'Clean circle style with Android/Google colors',
      badge: 'Utility',
      icon: '📶',
      config: {
        type: 'wifi',
        data: { wifiSsid: 'Airport-Guest-WiFi', wifiPass: 'freeinternet', wifiType: 'WPA' },
        design: {
          shape: 'circle',
          eyeframe: 'circle',
          eyeball: 'circle',
          fillType: 'solid',
          colorFg: '#34A853',
          colorBg: '#050816',
          transparent: false
        },
        logo: 'google',
        logoSize: 11,
        logoMode: 'embedded'
      }
    },
    {
      name: 'Creative Portfolio',
      desc: 'Elegant neon gradients with Instagram badge',
      badge: 'Design',
      icon: '🎨',
      config: {
        type: 'url',
        data: { url: 'https://behance.net/creative' },
        design: {
          shape: 'luxury',
          eyeframe: 'diamond',
          eyeball: 'diamond',
          fillType: 'linear',
          colorFg: '#805AD5',
          colorFg2: '#D53F8C',
          colorBg: '#050816',
          gradientAngle: '135',
          transparent: false
        },
        logo: 'instagram',
        logoSize: 12,
        logoMode: 'embedded'
      }
    },
    {
      name: 'Business Contact vCard',
      desc: 'Polished square structure for LinkedIn syncing',
      badge: 'Corporate',
      icon: '💼',
      config: {
        type: 'vcard',
        data: {
          vcardFirst: 'Alex',
          vcardLast: 'Rivers',
          vcardPhone: '+12025550174',
          vcardEmail: 'alex.rivers@agency.com',
          vcardCompany: 'Flow Design Inc',
          vcardTitle: 'Creative Director',
          vcardUrl: 'https://rivers.design'
        },
        design: {
          shape: 'square',
          eyeframe: 'square',
          eyeball: 'square',
          fillType: 'solid',
          colorFg: '#0077B5',
          colorBg: '#050816',
          transparent: false
        },
        logo: 'linkedin',
        logoSize: 12,
        logoMode: 'embedded'
      }
    },
    {
      name: 'App Download Hub',
      desc: 'Hexagonal pattern mapping to App stores',
      badge: 'SaaS App',
      icon: '📱',
      config: {
        type: 'app',
        data: { appStore: 'https://apps.apple.com/app/qr', appPlay: 'https://play.google.com/store/apps/qr' },
        design: {
          shape: 'hexagon',
          eyeframe: 'hexagon',
          eyeball: 'rounded',
          fillType: 'linear',
          colorFg: '#4FACFE',
          colorFg2: '#00F2FE',
          colorBg: '#050816',
          gradientAngle: '90',
          transparent: false
        },
        logo: 'google',
        logoSize: 11,
        logoMode: 'embedded'
      }
    },
    {
      name: 'Discount Coupon Code',
      desc: 'Luxury diamond framing for retail conversions',
      badge: 'Marketing',
      icon: '🏷️',
      config: {
        type: 'url',
        data: { url: 'https://mybrand.com/save30' },
        design: {
          shape: 'diamond',
          eyeframe: 'diamond',
          eyeball: 'diamond',
          fillType: 'radial',
          colorFg: '#D4AF37',
          colorFg2: '#AA7C11',
          colorBg: '#050816',
          transparent: false
        },
        logo: 'pinterest',
        logoSize: 12,
        logoMode: 'embedded'
      }
    },
    {
      name: 'Event Ticket Portal',
      desc: 'Futuristic pixel styling with Threads',
      badge: 'Entertainment',
      icon: '🎟️',
      config: {
        type: 'url',
        data: { url: 'https://events.qrhook.io/live' },
        design: {
          shape: 'pixel',
          eyeframe: 'corporate',
          eyeball: 'star',
          fillType: 'linear',
          colorFg: '#38B2AC',
          colorFg2: '#319795',
          colorBg: '#050816',
          gradientAngle: '120',
          transparent: false
        },
        logo: 'threads',
        logoSize: 12,
        logoMode: 'embedded'
      }
    },
    {
      name: 'Social Media Hub',
      desc: 'Rounded dot matrix for multi-channel profiles',
      badge: 'Social',
      icon: '🌐',
      config: {
        type: 'social',
        data: { socialIg: '@qrhook_studio', socialTw: '@qrhook', socialYt: 'https://youtube.com/qrhook' },
        design: {
          shape: 'dot',
          eyeframe: 'modern',
          eyeball: 'circle',
          fillType: 'linear',
          colorFg: '#E1306C',
          colorFg2: '#FF0000',
          colorBg: '#050816',
          gradientAngle: '180',
          transparent: false
        },
        logo: 'instagram',
        logoSize: 12,
        logoMode: 'embedded'
      }
    }
  ];

  // ==========================================
  // STATE MANAGEMENT
  // ==========================================
  let appState = {
    contentType: 'url',
    data: {
      url: 'https://qrhook.io/studio',
      text: '',
      emailTo: '',
      emailSubject: '',
      emailBody: '',
      phone: '',
      smsPhone: '',
      smsMsg: '',
      waPhone: '',
      waMsg: '',
      wifiSsid: '',
      wifiPass: '',
      wifiType: 'WPA',
      vcardFirst: '',
      vcardLast: '',
      vcardPhone: '',
      vcardEmail: '',
      vcardCompany: '',
      vcardTitle: '',
      vcardUrl: '',
      pdfUrl: '',
      appStore: '',
      appPlay: '',
      socialIg: '',
      socialTw: '',
      socialYt: '',
      mapsLat: '37.7749',
      mapsLng: '-122.4194'
    },
    design: {
      shape: 'square', 
      eyeframe: 'square', 
      eyeball: 'square', 
      fillType: 'solid', 
      colorFg: '#4FACFE',
      colorFg2: '#00F2FE',
      colorBg: '#050816',
      gradientAngle: 135,
      transparent: false
    },
    logo: {
      activeId: null, 
      customUrl: null, 
      customImageObject: null, 
      size: 12, 
      placement: 'embedded' 
    },
    beamEnabled: false,
    activeApiLang: 'curl',
    activeAnalyticsRange: '24h',
    
    // Auth & Quota States
    currentUser: null, // null (guest) or object { email, role, uid }
    userProjects: [],
    guestGeneratedPayloads: new Set() // Tracks unique drafts generated in session
  };

  // --- USAGE TRACKING SYSTEM ---
  // Load initial usage count from localStorage
  let freeUsageCount = parseInt(localStorage.getItem('qh_free_usage_count') || '0');
  // Canvas context elements
  const canvas = document.getElementById('qr-studio-canvas');
  const ctx = canvas.getContext('2d');
  
  canvas.width = 960;
  canvas.height = 960;

  const loadedBrandLogos = {};

  function preloadBrandLogos() {
    BRANDS.forEach(brand => {
      const img = new Image();
      const svgString = brand.svg;
      const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(svgBlob);
      img.onload = () => {
        URL.revokeObjectURL(url);
      };
      img.src = url;
      loadedBrandLogos[brand.id] = img;
    });
  }
  preloadBrandLogos();

  // ==========================================
  // AUTHENTICATION INTERFACE (Supabase & Fallback)
  // ==========================================
  
  class QRHookAuthManager {
    constructor() {
      this.supabase = null;
      this.isCloud = false;
      this.init();
    }

    init() {
      const url = localStorage.getItem('qh_supabase_url');
      const key = localStorage.getItem('qh_supabase_key');
      if (url && key && window.supabase) {
        try {
          this.supabase = window.supabase.createClient(url, key);
          this.isCloud = true;
          console.log("QRHOOK connected securely in Cloud Mode.");
        } catch (e) {
          console.error("Supabase initiation failed, falling back to LocalMock Mode.", e);
          this.isCloud = false;
        }
      } else {
        this.isCloud = false;
        this.setupLocalMockSeed();
      }
    }

    setupLocalMockSeed() {
      // Seed mock accounts if not already present
      if (!localStorage.getItem('qh_mock_users')) {
        const defaultUsers = [
          { email: 'admin@qrhook.io', password: 'admin123', role: 'Admin', qrCount: 0 },
          { email: 'pro@qrhook.io', password: 'pro123', role: 'Pro', qrCount: 0 },
          { email: 'agency@qrhook.io', password: 'agency123', role: 'Agency', qrCount: 0 },
          { email: 'user@qrhook.io', password: 'user123', role: 'User', qrCount: 0 },
          // --- OWNER ACCOUNT SYSTEM ---
          // Pre-seed the owner account credentials for local testing
          { email: 'owner@gmail.com', password: 'owner123', role: 'Pro', qrCount: 0 }
        ];
        localStorage.setItem('qh_mock_users', JSON.stringify(defaultUsers));
      } else {
        // --- OWNER ACCOUNT SYSTEM ---
        // Dynamically ensure the owner email is seeded even if local database already existed
        const users = JSON.parse(localStorage.getItem('qh_mock_users'));
        if (users && !users.find(u => u.email === OWNER_EMAIL)) {
          users.push({ email: OWNER_EMAIL, password: 'owner123', role: 'Pro', qrCount: 0 });
          localStorage.setItem('qh_mock_users', JSON.stringify(users));
        }
      }
      if (!localStorage.getItem('qh_mock_projects')) {
        localStorage.setItem('qh_mock_projects', JSON.stringify([]));
      }
    }

    async signUp(email, password) {
      if (this.isCloud) {
        const { data, error } = await this.supabase.auth.signUp({ email, password });
        if (error) throw error;
        
        // --- OWNER ACCOUNT SYSTEM ---
        // Automatically set Owner to 'Pro' role in DB profiles
        const role = (email === OWNER_EMAIL) ? 'Pro' : 'User';

        // Insert default profile entry
        const { error: profileErr } = await this.supabase
          .from('profiles')
          .insert([{ id: data.user.id, email: email, role: role, qr_count: 0 }]);
        
        return { email, role: role, uid: data.user.id };
      } else {
        const users = JSON.parse(localStorage.getItem('qh_mock_users') || '[]');
        if (users.find(u => u.email === email)) {
          throw new Error("User registration failed: Account email already registered.");
        }
        
        // --- OWNER ACCOUNT SYSTEM ---
        // Automatically set Owner to 'Pro' role
        const role = (email === OWNER_EMAIL) ? 'Pro' : 'User';

        const newUser = { email, password, role: role, qrCount: 0, uid: 'mock_' + Math.random().toString(36).substr(2, 9) };
        users.push(newUser);
        localStorage.setItem('qh_mock_users', JSON.stringify(users));
        return { email, role: role, uid: newUser.uid };
      }
    }

    async login(email, password) {
      if (this.isCloud) {
        const { data, error } = await this.supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        
        // Fetch role from profile table
        const { data: profile, error: pErr } = await this.supabase
          .from('profiles')
          .select('role')
          .eq('id', data.user.id)
          .single();
        
        let role = profile ? profile.role : 'User';

        // --- OWNER ACCOUNT SYSTEM ---
        // Automatically override/grant 'Pro' role for Owner Account
        if (email === OWNER_EMAIL) {
          role = 'Pro';
        }

        return { email, role, uid: data.user.id };
      } else {
        const users = JSON.parse(localStorage.getItem('qh_mock_users') || '[]');
        const matched = users.find(u => u.email === email && u.password === password);
        if (!matched) {
          throw new Error("Invalid login: Incorrect email or password.");
        }
        
        let role = matched.role;

        // --- OWNER ACCOUNT SYSTEM ---
        // Automatically override/grant 'Pro' role for Owner Account
        if (email === OWNER_EMAIL) {
          role = 'Pro';
        }

        return { email, role, uid: matched.uid || matched.email };
      }
    }

    async logout() {
      if (this.isCloud) {
        await this.supabase.auth.signOut();
      }
      localStorage.removeItem('qh_logged_in_session');
    }

    // Projects (Campaigns) Operations
    async saveProject(name, qrConfig) {
      if (!appState.currentUser) return;
      const user_id = appState.currentUser.uid;

      if (this.isCloud) {
        const { data, error } = await this.supabase
          .from('projects')
          .insert([{ user_id, name, qr_data: qrConfig }]);
        if (error) throw error;
        
        // Increment profile count
        await this.supabase.rpc('increment_qr_count', { user_uuid: user_id });
      } else {
        const projects = JSON.parse(localStorage.getItem('qh_mock_projects') || '[]');
        const id = 'proj_' + Math.random().toString(36).substr(2, 9);
        projects.push({ id, user_id, name, qr_data: qrConfig, created_at: new Date().toISOString() });
        localStorage.setItem('qh_mock_projects', JSON.stringify(projects));
        
        // Increment user local quota
        const users = JSON.parse(localStorage.getItem('qh_mock_users') || '[]');
        const uIdx = users.findIndex(u => u.email === appState.currentUser.email || u.uid === user_id);
        if (uIdx !== -1) {
          users[uIdx].qrCount = (users[uIdx].qrCount || 0) + 1;
          localStorage.setItem('qh_mock_users', JSON.stringify(users));
        }
      }
    }

    async getProjects() {
      if (!appState.currentUser) return [];
      const user_id = appState.currentUser.uid;

      if (this.isCloud) {
        const { data, error } = await this.supabase
          .from('projects')
          .select('*')
          .eq('user_id', user_id);
        if (error) throw error;
        return data.map(d => ({ id: d.id, name: d.name, qr_data: d.qr_data, created_at: d.created_at }));
      } else {
        const projects = JSON.parse(localStorage.getItem('qh_mock_projects') || '[]');
        return projects.filter(p => p.user_id === user_id);
      }
    }

    async deleteProject(id) {
      if (this.isCloud) {
        const { error } = await this.supabase.from('projects').delete().eq('id', id);
        if (error) throw error;
      } else {
        let projects = JSON.parse(localStorage.getItem('qh_mock_projects') || '[]');
        projects = projects.filter(p => p.id !== id);
        localStorage.setItem('qh_mock_projects', JSON.stringify(projects));
      }
    }

    // Admin Operations (Get all users directory details)
    async adminGetUsers() {
      if (!appState.currentUser || appState.currentUser.role !== 'Admin') return [];
      
      if (this.isCloud) {
        const { data, error } = await this.supabase
          .from('profiles')
          .select('*');
        if (error) throw error;
        return data;
      } else {
        const users = JSON.parse(localStorage.getItem('qh_mock_users') || '[]');
        const projects = JSON.parse(localStorage.getItem('qh_mock_projects') || '[]');
        
        return users.map(u => {
          const uId = u.uid || u.email;
          const count = projects.filter(p => p.user_id === uId).length;
          return { id: uId, email: u.email, role: u.role, qr_count: count };
        });
      }
    }

    async adminUpdateUserRole(userId, newRole) {
      if (this.isCloud) {
        const { error } = await this.supabase
          .from('profiles')
          .update({ role: newRole })
          .eq('id', userId);
        if (error) throw error;
      } else {
        const users = JSON.parse(localStorage.getItem('qh_mock_users') || '[]');
        const idx = users.findIndex(u => u.uid === userId || u.email === userId);
        if (idx !== -1) {
          users[idx].role = newRole;
          localStorage.setItem('qh_mock_users', JSON.stringify(users));
        }
      }
    }

    async adminDeleteUser(userId) {
      if (this.isCloud) {
        // RLS cascade will handle profile deletion
        const { error } = await this.supabase.auth.admin.deleteUser(userId);
        if (error) throw error;
      } else {
        let users = JSON.parse(localStorage.getItem('qh_mock_users') || '[]');
        users = users.filter(u => u.uid !== userId && u.email !== userId);
        localStorage.setItem('qh_mock_users', JSON.stringify(users));
      }
    }
  }

  const authManager = new QRHookAuthManager();

  // ==========================================
  // AUTH UI CONTROLLER & ROUTER
  // ==========================================
  const loginModal = document.getElementById('login-modal');
  const signupModal = document.getElementById('signup-modal');
  const settingsModal = document.getElementById('settings-modal');
  const limitModal = document.getElementById('freemium-limit-modal');

  // Trigger elements
  const btnLogin = document.getElementById('btn-login');
  const btnSignup = document.getElementById('btn-signup');
  const btnOpenSettings = document.getElementById('btn-open-settings');

  // Open actions
  btnLogin.addEventListener('click', () => loginModal.classList.add('active'));
  btnSignup.addEventListener('click', () => signupModal.classList.add('active'));
  btnOpenSettings.addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('settings-db-url').value = localStorage.getItem('qh_supabase_url') || '';
    document.getElementById('settings-db-key').value = localStorage.getItem('qh_supabase_key') || '';
    settingsModal.classList.add('active');
  });

  // Close actions
  document.getElementById('login-close').addEventListener('click', () => loginModal.classList.remove('active'));
  document.getElementById('signup-close').addEventListener('click', () => signupModal.classList.remove('active'));
  document.getElementById('settings-close').addEventListener('click', () => settingsModal.classList.remove('active'));

  // Switch links inside modals
  document.getElementById('link-goto-signup').addEventListener('click', (e) => {
    e.preventDefault();
    loginModal.classList.remove('active');
    signupModal.classList.add('active');
  });
  document.getElementById('link-goto-login').addEventListener('click', (e) => {
    e.preventDefault();
    signupModal.classList.remove('active');
    loginModal.classList.add('active');
  });

  // Freemium limit buttons
  document.getElementById('limit-btn-signup').addEventListener('click', () => {
    limitModal.classList.remove('active');
    signupModal.classList.add('active');
  });
  document.getElementById('limit-btn-login').addEventListener('click', () => {
    limitModal.classList.remove('active');
    loginModal.classList.add('active');
  });

  // Handle DB Credentials Settings Submission
  document.getElementById('settings-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const url = document.getElementById('settings-db-url').value.trim();
    const key = document.getElementById('settings-db-key').value.trim();

    if (url && key) {
      localStorage.setItem('qh_supabase_url', url);
      localStorage.setItem('qh_supabase_key', key);
    } else {
      localStorage.removeItem('qh_supabase_url');
      localStorage.removeItem('qh_supabase_key');
    }
    
    settingsModal.classList.remove('active');
    // Refresh page to re-initialize connection mode
    window.location.reload();
  });

  // Password Strength Checker UI
  const signupPass = document.getElementById('signup-password');
  const strengthBar = document.getElementById('password-strength-bar');
  const strengthText = document.getElementById('password-strength-text');

  signupPass.addEventListener('input', (e) => {
    const val = e.target.value;
    let score = 0;
    if (val.length >= 6) score++;
    if (/[A-Z]/.test(val)) score++;
    if (/[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;

    if (val.length === 0) {
      strengthBar.style.width = '0%';
      strengthText.textContent = '';
    } else if (score <= 1) {
      strengthBar.style.width = '25%';
      strengthBar.style.backgroundColor = '#EF4444';
      strengthText.textContent = 'Weak Password (Add digits/capitals)';
      strengthText.style.color = '#EF4444';
    } else if (score <= 3) {
      strengthBar.style.width = '60%';
      strengthBar.style.backgroundColor = '#FBBF24';
      strengthText.textContent = 'Medium strength';
      strengthText.style.color = '#FBBF24';
    } else {
      strengthBar.style.width = '100%';
      strengthBar.style.backgroundColor = '#10B981';
      strengthText.textContent = 'Strong Password';
      strengthText.style.color = '#10B981';
    }
  });

  // Submit Login
  document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const pass = document.getElementById('login-password').value;
    const btn = document.getElementById('login-submit-btn');

    btn.textContent = 'Verifying...';
    btn.disabled = true;

    try {
      const user = await authManager.login(email, pass);
      appState.currentUser = user;
      
      // Save session if remember is active
      if (document.getElementById('login-remember').checked) {
        localStorage.setItem('qh_logged_in_session', JSON.stringify(user));
      }
      
      loginModal.classList.remove('active');
      await syncUserAppState();
      updateAuthUI();
      drawQRCode();
    } catch (err) {
      alert(err.message);
    } finally {
      btn.textContent = 'Login to Account';
      btn.disabled = false;
    }
  });

  // Submit Sign Up
  document.getElementById('signup-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('signup-email').value.trim();
    const pass = document.getElementById('signup-password').value;
    const btn = document.getElementById('signup-submit-btn');

    if (pass.length < 6) {
      alert("Registration failed: Password must be at least 6 characters.");
      return;
    }

    btn.textContent = 'Creating...';
    btn.disabled = true;

    try {
      const user = await authManager.signUp(email, pass);
      alert("Account created successfully! You are now logged in.");
      appState.currentUser = user;
      
      // Save session
      localStorage.setItem('qh_logged_in_session', JSON.stringify(user));
      
      signupModal.classList.remove('active');
      await syncUserAppState();
      updateAuthUI();
      drawQRCode();
    } catch (err) {
      alert(err.message);
    } finally {
      btn.textContent = 'Register Free Account';
      btn.disabled = false;
    }
  });

  // Submit Logout
  document.getElementById('btn-logout').addEventListener('click', async (e) => {
    e.preventDefault();
    if (confirm("Are you sure you want to logout?")) {
      await authManager.logout();
      appState.currentUser = null;
      appState.userProjects = [];
      updateAuthUI();
      drawQRCode();
    }
  });

  // Profile Menu Dropdown trigger toggle
  const profileTrigger = document.getElementById('profile-menu-trigger');
  const profileDropdown = document.getElementById('profile-dropdown-list');

  profileTrigger.addEventListener('click', (e) => {
    e.stopPropagation();
    profileDropdown.classList.toggle('active');
  });

  document.addEventListener('click', () => {
    profileDropdown.classList.remove('active');
  });

  // ==========================================
  // SESSION RECOVERY ON LOAD
  // ==========================================
  async function checkActiveSession() {
    const saved = localStorage.getItem('qh_logged_in_session');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);

        // --- OWNER ACCOUNT SYSTEM ---
        // Ensure restored session has 'Pro' role for Owner Account
        if (parsed && parsed.email === OWNER_EMAIL) {
          parsed.role = 'Pro';
        }

        appState.currentUser = parsed;
        await syncUserAppState();
        updateAuthUI();
      } catch (e) {
        console.error("Session recovery failed", e);
        localStorage.removeItem('qh_logged_in_session');
      }
    }
  }

  // Load projects from cloud/local storage to update appState
  async function syncUserAppState() {
    if (appState.currentUser) {
      try {
        const projects = await authManager.getProjects();
        appState.userProjects = projects;
      } catch (e) {
        console.error("Failed to load user projects", e);
      }
    }
  }

  // Update DOM elements based on Auth role states
  function updateAuthUI() {
    const headerAuthBtn = document.getElementById('header-auth-buttons');
    const headerProfile = document.getElementById('header-profile-menu');
    const adminPanel = document.getElementById('admin-panel-section');
    const groupSavedProjects = document.getElementById('group-saved-projects');
    const btnSaveProject = document.getElementById('btn-save-project');

    if (appState.currentUser) {
      // Logged In State
      headerAuthBtn.style.display = 'none';
      headerProfile.style.display = 'block';

      const email = appState.currentUser.email;
      const role = appState.currentUser.role;
      
      document.getElementById('profile-display-name').textContent = email.split('@')[0];
      document.getElementById('dropdown-user-email').textContent = email;
      document.getElementById('dropdown-user-role').textContent = `${role} Tier`;

      // Limit widgets display
      const quotaWidget = document.getElementById('dropdown-user-quota-widget');
      const quotaDivider = document.getElementById('dropdown-quota-divider');
      const count = appState.userProjects.length;

      // --- OWNER ACCOUNT SYSTEM ---
      // Check if logged-in user is the owner
      const isOwner = email === OWNER_EMAIL;

      if (['Pro', 'Agency', 'Admin'].includes(role) || isOwner) {
        // Unlimited
        quotaWidget.style.display = 'none';
        quotaDivider.style.display = 'none';
        
        // Hide upgrade pricing buttons/banners for Admin/Pro/Agency/Owner
        document.querySelectorAll('.pricing-card').forEach(card => {
          card.style.display = 'none';
        });
        document.getElementById('pricing').style.display = 'none';
        document.querySelectorAll('#nav-menu a[href="#pricing"]').forEach(el => el.style.display = 'none');
      } else {
        // Standard User (20 Limit)
        quotaWidget.style.display = 'block';
        quotaDivider.style.display = 'block';
        document.getElementById('dropdown-quota-fraction').textContent = `${count} / 20`;
        const percentage = Math.min((count / 20) * 100, 100);
        document.getElementById('dropdown-quota-progress').style.width = `${percentage}%`;

        // Restore pricing visible
        document.getElementById('pricing').style.display = 'block';
        document.querySelectorAll('.pricing-card').forEach(card => card.style.display = 'flex');
        document.querySelectorAll('#nav-menu a[href="#pricing"]').forEach(el => el.style.display = 'block');
      }

      // Display Campaigns accordion panel on the left builder
      groupSavedProjects.style.display = 'block';
      renderSavedProjects();

      // Show Save Campaign button
      btnSaveProject.style.display = 'block';

      // Admin Panel section trigger
      if (role === 'Admin') {
        adminPanel.style.display = 'block';
        document.getElementById('dropdown-link-admin').style.display = 'block';
        loadAdminUsersTable();
      } else {
        adminPanel.style.display = 'none';
        document.getElementById('dropdown-link-admin').style.display = 'none';
      }

    } else {
      // Guest State
      headerAuthBtn.style.display = 'block';
      headerProfile.style.display = 'none';
      adminPanel.style.display = 'none';
      groupSavedProjects.style.display = 'none';
      btnSaveProject.style.display = 'none';

      // Restore pricing visible
      document.getElementById('pricing').style.display = 'block';
      document.querySelectorAll('.pricing-card').forEach(card => card.style.display = 'flex');
      document.querySelectorAll('#nav-menu a[href="#pricing"]').forEach(el => el.style.display = 'block');
    }

    // --- USAGE TRACKING SYSTEM ---
    // Update panel display state during any auth status change
    updateUsagePanel();
  }

  // ==========================================
  // FREE PLAN ACTIONS USAGE SYSTEM
  // ==========================================

  // List of buttons that count towards usage and get disabled
  const usageButtons = [
    'btn-download-png',
    'btn-download-svg',
    'btn-save-project',
    'btn-copy-embed',
    'btn-print-qr'
  ];

  // Disable all listed buttons once limit is reached
  function disableUsageButtons() {
    usageButtons.forEach(id => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.disabled = true;
        btn.style.opacity = '0.5';
        btn.style.cursor = 'not-allowed';
      }
    });
  }

  // Enable all listed buttons for owners or below limit
  function enableUsageButtons() {
    usageButtons.forEach(id => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.disabled = false;
        btn.style.opacity = '';
        btn.style.cursor = '';
      }
    });
  }

  // Update stats on usage panel
  function updateUsagePanel() {
    const email = appState.currentUser ? appState.currentUser.email : null;
    const role = appState.currentUser ? appState.currentUser.role : 'Guest';
    
    // --- OWNER BYPASS & PREMIUM BYPASS ---
    // Check if current user is owner or Pro/Agency/Admin
    const isOwner = email === OWNER_EMAIL;
    const isPremium = isOwner || ['Pro', 'Agency', 'Admin'].includes(role);

    const titleEl = document.getElementById('usage-title');
    const statsEl = document.getElementById('usage-stats');
    const remainEl = document.getElementById('usage-remaining');

    if (!titleEl || !statsEl || !remainEl) return;

    if (isOwner) {
      titleEl.textContent = 'Pro Owner Account';
      statsEl.textContent = 'Unlimited Access';
      remainEl.style.display = 'none';
      enableUsageButtons();
    } else if (isPremium) {
      titleEl.textContent = `${role} Account`;
      statsEl.textContent = 'Unlimited Access';
      remainEl.style.display = 'none';
      enableUsageButtons();
    } else {
      // Free Plan Users (Standard User or Guest)
      titleEl.textContent = 'Free Plan';
      statsEl.textContent = `Used: ${freeUsageCount} / 5`;
      remainEl.style.display = 'block';
      remainEl.textContent = `Remaining: ${Math.max(0, 5 - freeUsageCount)}`;

      // --- BUTTON DISABLING ---
      if (freeUsageCount >= 5) {
        disableUsageButtons();
      } else {
        enableUsageButtons();
      }
    }
  }

  // Check and increment usage before any free plan action
  function checkAndIncrementUsage(actionCallback) {
    const email = appState.currentUser ? appState.currentUser.email : null;
    const role = appState.currentUser ? appState.currentUser.role : 'Guest';
    
    // --- OWNER BYPASS & PREMIUM BYPASS ---
    const isOwner = email === OWNER_EMAIL;
    const isPremium = isOwner || ['Pro', 'Agency', 'Admin'].includes(role);

    if (isPremium) {
      actionCallback();
      return;
    }

    // --- LIMIT CHECKING ---
    if (freeUsageCount >= 5) {
      updateUsagePanel();
      // Show Premium Upgrade Modal
      document.getElementById('premium-upgrade-modal').classList.add('active');
      return;
    }

    // Execute the action (png download, svg download, copy embed, print copy)
    actionCallback();

    // --- USAGE TRACKING & INCREMENT ---
    freeUsageCount++;
    localStorage.setItem('qh_free_usage_count', freeUsageCount);
    
    // --- INSTANT UPDATE ---
    updateUsagePanel();

    // Show Premium Modal if this action hits the limit
    if (freeUsageCount >= 5) {
      document.getElementById('premium-upgrade-modal').classList.add('active');
    }
  }

  // Wire up Premium Upgrade Modal actions
  document.getElementById('premium-btn-upgrade').addEventListener('click', () => {
    document.getElementById('premium-upgrade-modal').classList.remove('active');
    const pricingSection = document.getElementById('pricing');
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: 'smooth' });
    }
  });

  document.getElementById('premium-btn-close').addEventListener('click', () => {
    document.getElementById('premium-upgrade-modal').classList.remove('active');
  });

  // ==========================================
  // SAVE CAMPAIGNS (PROJECTS) LOGIC
  // ==========================================

  // Save current design
  document.getElementById('btn-save-project').addEventListener('click', async () => {
    if (!appState.currentUser) return;

    // --- OWNER ACCOUNT SYSTEM ---
    // Check limit for standard user (20 max), but bypass if owner
    const isOwner = appState.currentUser && appState.currentUser.email === OWNER_EMAIL;
    if (appState.currentUser.role === 'User' && !isOwner && appState.userProjects.length >= 20) {
      alert("Campaign limit reached: Standard tier accounts can save a maximum of 20 QR projects. Upgrade to Pro for unlimited saves.");
      return;
    }

    // --- LIMIT CHECKING FOR FREE ACTIONS ---
    const role = appState.currentUser.role;
    const isPremium = isOwner || ['Pro', 'Agency', 'Admin'].includes(role);
    if (!isPremium && freeUsageCount >= 5) {
      updateUsagePanel();
      document.getElementById('premium-upgrade-modal').classList.add('active');
      return;
    }

    const campaignName = prompt("Enter a name for this QR Campaign:", `Campaign-${Date.now().toString().slice(-4)}`);
    if (!campaignName) return;

    const qrConfig = {
      contentType: appState.contentType,
      data: JSON.parse(JSON.stringify(appState.data)),
      design: JSON.parse(JSON.stringify(appState.design)),
      logo: JSON.parse(JSON.stringify(appState.logo))
    };

    try {
      await authManager.saveProject(campaignName, qrConfig);
      await syncUserAppState();
      updateAuthUI();
      alert("Project saved successfully!");

      // --- USAGE TRACKING FOR SUCCESSFUL SAVE ---
      if (!isPremium) {
        freeUsageCount++;
        localStorage.setItem('qh_free_usage_count', freeUsageCount);
        updateUsagePanel();
        if (freeUsageCount >= 5) {
          document.getElementById('premium-upgrade-modal').classList.add('active');
        }
      }
    } catch (e) {
      alert("Failed to save project: " + e.message);
    }
  });

  // Render Saved projects in the accordion list
  function renderSavedProjects() {
    const deck = document.getElementById('saved-projects-deck');
    const title = document.getElementById('title-saved-projects');
    
    deck.innerHTML = '';
    title.textContent = `My Saved Campaigns (${appState.userProjects.length})`;

    if (appState.userProjects.length === 0) {
      deck.innerHTML = `<p style="color: var(--text-muted); font-size: 0.85rem; text-align: center; padding: 1rem;">No saved projects yet. Create and save a QR to store it here.</p>`;
      return;
    }

    appState.userProjects.forEach(proj => {
      const row = document.createElement('div');
      row.className = 'project-item-row';
      const date = new Date(proj.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
      
      row.innerHTML = `
        <div class="project-item-info">
          <span class="project-item-name">${proj.name}</span>
          <span class="project-item-date">${proj.qr_data.contentType.toUpperCase()} • Saved ${date}</span>
        </div>
        <div class="project-actions">
          <button class="project-btn-delete" title="Delete Saved Campaign" data-id="${proj.id}">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
          </button>
        </div>
      `;

      // Clicking row loads design config
      row.addEventListener('click', (e) => {
        // Prevent trigger load if clicking delete button
        if (e.target.closest('.project-btn-delete')) return;
        loadProjectConfig(proj.qr_data);
      });

      // Handle delete
      row.querySelector('.project-btn-delete').addEventListener('click', async (e) => {
        e.stopPropagation();
        if (confirm(`Are you sure you want to delete campaign "${proj.name}"?`)) {
          try {
            await authManager.deleteProject(proj.id);
            await syncUserAppState();
            updateAuthUI();
          } catch (err) {
            alert(err.message);
          }
        }
      });

      deck.appendChild(row);
    });
  }

  // Load configurations back to appState builder
  function loadProjectConfig(config) {
    appState.contentType = config.contentType;
    Object.assign(appState.data, config.data);
    Object.assign(appState.design, config.design);
    Object.assign(appState.logo, config.logo);

    // Sync input displays
    document.querySelectorAll('.type-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.type === config.contentType);
    });
    document.querySelectorAll('.input-type-fields').forEach(f => f.style.display = 'none');
    document.getElementById(`fields-${config.contentType}`).style.display = 'block';

    // Sync input form inputs
    Object.entries(config.data).forEach(([key, val]) => {
      const inputId = Object.keys(textInputsMapping).find(k => textInputsMapping[k] === key);
      if (inputId) {
        document.getElementById(inputId).value = val;
      }
    });

    // Handle Custom logo file memory reload fallback
    if (config.logo.activeId === 'custom' && config.logo.customUrl) {
      const img = new Image();
      img.onload = () => {
        appState.logo.customImageObject = img;
        drawQRCode();
      };
      img.src = config.logo.customUrl;
    }

    syncDesignControls();
    drawQRCode();
    alert("Campaign design loaded into Builder workspace!");
  }

  // ==========================================
  // ADMIN CONTROL PANEL LOGIC
  // ==========================================
  async function loadAdminUsersTable() {
    const listBody = document.getElementById('admin-users-list');
    listBody.innerHTML = '<tr><td colspan="5" style="text-align:center;">Querying user records...</td></tr>';
    
    try {
      const users = await authManager.adminGetUsers();
      listBody.innerHTML = '';
      
      document.getElementById('admin-stat-users').textContent = users.length;
      
      // Calculate active projects sum
      const totalProjs = users.reduce((acc, curr) => acc + (curr.qr_count || 0), 0);
      document.getElementById('admin-stat-projects').textContent = totalProjs;

      if (users.length === 0) {
        listBody.innerHTML = '<tr><td colspan="5" style="text-align:center;">No user records in datastore.</td></tr>';
        return;
      }

      users.forEach(u => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td style="padding: 1rem; font-weight:600;">${u.email}</td>
          <td style="padding: 1rem;">
            <select class="admin-select-role" data-id="${u.id}">
              <option value="User" ${u.role === 'User' ? 'selected' : ''}>User (Free)</option>
              <option value="Pro" ${u.role === 'Pro' ? 'selected' : ''}>Pro</option>
              <option value="Agency" ${u.role === 'Agency' ? 'selected' : ''}>Agency</option>
              <option value="Admin" ${u.role === 'Admin' ? 'selected' : ''}>Admin</option>
            </select>
          </td>
          <td style="padding: 1rem; font-family: var(--font-display);">${u.qr_count || 0} Saved</td>
          <td style="padding: 1rem; text-align: right;">
            <button class="admin-btn-action" data-id="${u.id}">Delete</button>
          </td>
        `;

        // Handle Role Override Change
        tr.querySelector('.admin-select-role').addEventListener('change', async (e) => {
          const newRole = e.target.value;
          const uId = e.target.dataset.id;
          try {
            await authManager.adminUpdateUserRole(uId, newRole);
            
            // If the admin modifies their own role, sync session
            if (appState.currentUser && (appState.currentUser.uid === uId || appState.currentUser.email === uId)) {
              appState.currentUser.role = newRole;
              localStorage.setItem('qh_logged_in_session', JSON.stringify(appState.currentUser));
              updateAuthUI();
            }
            alert(`Role override updated for ${u.email} -> ${newRole}`);
            loadAdminUsersTable();
          } catch (err) {
            alert(err.message);
          }
        });

        // Handle Delete User
        tr.querySelector('.admin-btn-action').addEventListener('click', async () => {
          if (confirm(`Warning: Are you sure you want to permanently delete user "${u.email}"?`)) {
            try {
              await authManager.adminDeleteUser(u.id);
              alert("User account removed.");
              loadAdminUsersTable();
            } catch (err) {
              alert(err.message);
            }
          }
        });

        listBody.appendChild(tr);
      });

    } catch (e) {
      listBody.innerHTML = `<tr><td colspan="5" style="text-align:center; color:#EF4444;">Failed to query: ${e.message}</td></tr>`;
    }
  }

  // ==========================================
  // DYNAMIC COMPONENT RENDERING
  // ==========================================

  // Populate Brand Logos Grid
  const logosDeck = document.getElementById('brand-logos-deck');
  
  function renderBrandLogos(filterQuery = '') {
    logosDeck.innerHTML = '';
    const filtered = BRANDS.filter(brand => 
      brand.name.toLowerCase().includes(filterQuery.toLowerCase())
    );

    filtered.forEach(brand => {
      const card = document.createElement('div');
      card.className = `brand-card ${appState.logo.activeId === brand.id ? 'selected' : ''}`;
      card.dataset.id = brand.id;
      card.innerHTML = `
        <div class="brand-card-logo">${brand.svg}</div>
        <div class="brand-card-name">${brand.name}</div>
      `;
      logosDeck.appendChild(card);

      card.addEventListener('click', () => {
        selectLogo(brand.id);
      });
    });
  }
  renderBrandLogos();

  // Populate Templates List
  const templatesDeck = document.getElementById('templates-deck');
  
  function renderTemplates() {
    templatesDeck.innerHTML = '';
    TEMPLATES.forEach(tmpl => {
      const card = document.createElement('div');
      card.className = 'glass-panel template-card glow-card';
      card.innerHTML = `
        <div class="template-badge">${tmpl.badge}</div>
        <div class="template-visual-icon">${tmpl.icon}</div>
        <div class="template-details">
          <h3>${tmpl.name}</h3>
          <p>${tmpl.desc}</p>
        </div>
      `;
      templatesDeck.appendChild(card);

      card.addEventListener('click', () => {
        applyTemplate(tmpl);
      });
    });
  }
  renderTemplates();

  // ==========================================
  // CORE QR CODE RENDERING ENGINE
  // ==========================================

  function drawQRCode() {
    let qrData = getEncodedContent();

    // --- FREEMIUM QUOTA LIMIT ENFORCEMENT ---
    // --- OWNER ACCOUNT SYSTEM ---
    // Check if logged-in user is the owner to bypass limits
    const isOwner = appState.currentUser && appState.currentUser.email === OWNER_EMAIL;
    const isSpecialTier = isOwner || (appState.currentUser && ['Pro', 'Agency', 'Admin'].includes(appState.currentUser.role));
    
    if (!isSpecialTier) {
      if (!appState.currentUser) {
        // Guest: max 5 unique payloads
        if (!appState.guestGeneratedPayloads.has(qrData)) {
          if (appState.guestGeneratedPayloads.size >= 5) {
            limitModal.classList.add('active');
            return; // Block generation!
          }
          appState.guestGeneratedPayloads.add(qrData);
        }
      } else {
        // Standard Registered User: max 20 unique designs/saved projects
        const count = appState.userProjects.length;
        if (count >= 20) {
          // Check if we are drawing something already in user projects
          const isSaved = appState.userProjects.some(p => getEncodedContentOfConfig(p.qr_data) === qrData);
          if (!isSaved && count >= 20) {
            alert("Lockout warning: Free registered tier accounts are capped at 20 campaigns. Please upgrade to Pro to unlock unlimited generation!");
            return;
          }
        }
      }
    }

    try {
      const ecLevel = appState.logo.activeId ? 'H' : 'M';
      
      const qr = qrcode(0, ecLevel);
      qr.addData(qrData);
      qr.make();

      const moduleCount = qr.getModuleCount();
      const cellSize = canvas.width / moduleCount;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!appState.design.transparent) {
        ctx.fillStyle = appState.design.colorBg;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      const skippedCells = new Set();
      const N = moduleCount;

      // Skip finder pattern coordinates
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          skippedCells.add(`${r},${c}`);
        }
      }
      for (let r = 0; r < 7; r++) {
        for (let c = N - 7; c < N; c++) {
          skippedCells.add(`${r},${c}`);
        }
      }
      for (let r = N - 7; r < N; r++) {
        for (let c = 0; c < 7; c++) {
          skippedCells.add(`${r},${c}`);
        }
      }

      // Skip center region for logo
      const center = Math.floor(N / 2);
      let logoBlockRadius = 0;
      
      if (appState.logo.activeId && appState.logo.placement === 'embedded') {
        const sizePercent = appState.logo.size; 
        logoBlockRadius = Math.ceil((N * (sizePercent / 100)) / 2) + 1;
        
        for (let r = center - logoBlockRadius; r <= center + logoBlockRadius; r++) {
          for (let c = center - logoBlockRadius; c <= center + logoBlockRadius; c++) {
            skippedCells.add(`${r},${c}`);
          }
        }
      }

      if (appState.logo.activeId && appState.logo.placement === 'watermark') {
        drawLogoAsset(center * cellSize, center * cellSize, canvas.width * 0.5, 0.15);
      }

      // Create Fill Styles
      let fillStyle;
      if (appState.design.fillType === 'solid') {
        fillStyle = appState.design.colorFg;
      } else if (appState.design.fillType === 'linear') {
        const angleRad = (appState.design.gradientAngle * Math.PI) / 180;
        const x1 = Math.cos(angleRad) * canvas.width;
        const y1 = Math.sin(angleRad) * canvas.height;
        const grad = ctx.createLinearGradient(0, 0, x1 > 0 ? x1 : 0, y1 > 0 ? y1 : 0);
        grad.addColorStop(0, appState.design.colorFg);
        grad.addColorStop(1, appState.design.colorFg2);
        fillStyle = grad;
      } else if (appState.design.fillType === 'radial') {
        const grad = ctx.createRadialGradient(
          canvas.width / 2, canvas.height / 2, 10,
          canvas.width / 2, canvas.height / 2, canvas.width / 1.4
        );
        grad.addColorStop(0, appState.design.colorFg);
        grad.addColorStop(1, appState.design.colorFg2);
        fillStyle = grad;
      } else if (appState.design.fillType === 'mesh' || appState.design.fillType === 'dual') {
        const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        grad.addColorStop(0, appState.design.colorFg);
        grad.addColorStop(0.5, appState.design.colorFg2);
        grad.addColorStop(1, '#00F2FE');
        fillStyle = grad;
      }

      ctx.fillStyle = fillStyle;

      // Draw Dark Modules
      for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {
          if (qr.isDark(r, c) && !skippedCells.has(`${r},${c}`)) {
            drawModule(r, c, cellSize, appState.design.shape, fillStyle);
          }
        }
      }

      // Draw Finder patterns
      drawEye(0, 0, cellSize, N, fillStyle); 
      drawEye(0, N - 7, cellSize, N, fillStyle); // Top Right (c offset)
      drawEye(N - 7, 0, cellSize, N, fillStyle); // Bottom Left (r offset)

      // Draw Logos
      if (appState.logo.activeId) {
        const logoTargetSize = canvas.width * (appState.logo.size / 100);
        
        if (appState.logo.placement === 'embedded' || appState.logo.placement === 'floating') {
          drawLogoAsset(canvas.width / 2, canvas.height / 2, logoTargetSize, 1.0);
        } else if (appState.logo.placement === 'side') {
          drawLogoAsset(canvas.width - logoTargetSize, canvas.height / 2, logoTargetSize, 1.0);
        } else if (appState.logo.placement === 'corner') {
          const cX = (N - 3.5) * cellSize;
          const cY = 3.5 * cellSize;
          drawLogoAsset(cX, cY, logoTargetSize * 0.9, 1.0);
        }
      }

      updateScanabilityStatus(N);

    } catch (e) {
      console.error("QR Generation Error: ", e);
    }
  }

  // Draw individual modules
  function drawModule(r, c, w, shape, style) {
    const x = c * w;
    const y = r * w;
    const padding = 0.5;

    ctx.beginPath();
    switch (shape) {
      case 'rounded':
        ctx.roundRect(x + padding, y + padding, w - padding * 2, w - padding * 2, w * 0.3);
        ctx.fill();
        break;
      
      case 'circle':
        ctx.arc(x + w / 2, y + w / 2, w * 0.4, 0, 2 * Math.PI);
        ctx.fill();
        break;

      case 'diamond':
        ctx.moveTo(x + w / 2, y);
        ctx.lineTo(x + w, y + w / 2);
        ctx.lineTo(x + w / 2, y + w);
        ctx.lineTo(x, y + w / 2);
        ctx.closePath();
        ctx.fill();
        break;

      case 'hexagon':
        ctx.moveTo(x + w / 2, y);
        ctx.lineTo(x + w, y + w * 0.25);
        ctx.lineTo(x + w, y + w * 0.75);
        ctx.lineTo(x + w / 2, y + w);
        ctx.lineTo(x, y + w * 0.75);
        ctx.lineTo(x, y + w * 0.25);
        ctx.closePath();
        ctx.fill();
        break;

      case 'dot':
        ctx.arc(x + w / 2, y + w / 2, w * 0.25, 0, 2 * Math.PI);
        ctx.fill();
        break;

      case 'bubble':
        ctx.moveTo(x + w * 0.5, y);
        ctx.arcTo(x + w, y, x + w, y + w * 0.5, w * 0.4);
        ctx.lineTo(x + w, y + w); 
        ctx.lineTo(x, y + w);
        ctx.arcTo(x, y, x + w * 0.5, y, w * 0.4);
        ctx.closePath();
        ctx.fill();
        break;

      case 'pixel':
        ctx.rect(x + w * 0.15, y + w * 0.15, w * 0.7, w * 0.7);
        ctx.fill();
        break;

      case 'luxury':
        ctx.strokeStyle = ctx.fillStyle;
        ctx.lineWidth = w * 0.15;
        ctx.moveTo(x + w / 2, y + w * 0.1);
        ctx.lineTo(x + w - w * 0.1, y + w / 2);
        ctx.lineTo(x + w / 2, y + w - w * 0.1);
        ctx.lineTo(x + w * 0.1, y + w / 2);
        ctx.closePath();
        ctx.stroke();
        break;

      case 'ai':
        ctx.arc(x + w / 2, y + w / 2, w * 0.35, 0, 2 * Math.PI);
        ctx.fill();
        ctx.rect(x + w * 0.45, y, w * 0.1, w * 0.1);
        ctx.rect(x, y + w * 0.45, w * 0.1, w * 0.1);
        ctx.fill();
        break;

      case 'square':
      default:
        ctx.rect(x, y, w, w);
        ctx.fill();
        break;
    }
  }

  // Draw eye frame and eyeball
  function drawEye(rOffset, cOffset, w, N, style) {
    const x = cOffset * w;
    const y = rOffset * w;
    const cX = x + 3.5 * w;
    const cY = y + 3.5 * w;

    ctx.save();
    ctx.beginPath();
    ctx.strokeStyle = style;
    ctx.lineWidth = w;
    
    switch (appState.design.eyeframe) {
      case 'rounded':
        ctx.roundRect(x + w/2, y + w/2, 6 * w, 6 * w, 1.5 * w);
        ctx.stroke();
        break;

      case 'circle':
        ctx.arc(cX, cY, 2.7 * w, 0, 2 * Math.PI);
        ctx.stroke();
        break;

      case 'diamond':
        ctx.translate(cX, cY);
        ctx.rotate(45 * Math.PI / 180);
        ctx.strokeRect(-2.3 * w, -2.3 * w, 4.6 * w, 4.6 * w);
        break;

      case 'hexagon':
        ctx.translate(cX, cY);
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const angle = (i * 60 * Math.PI) / 180;
          const hX = 3 * w * Math.cos(angle);
          const hY = 3 * w * Math.sin(angle);
          if (i === 0) ctx.moveTo(hX, hY);
          else ctx.lineTo(hX, hY);
        }
        ctx.closePath();
        ctx.stroke();
        break;

      case 'corporate':
        ctx.strokeRect(x + w/2, y + w/2, 6 * w, 6 * w);
        ctx.lineWidth = w * 0.3;
        ctx.strokeRect(x + w*1.2, y + w*1.2, 4.6 * w, 4.6 * w);
        break;

      case 'glass':
        ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.roundRect(x + w/2, y + w/2, 6 * w, 6 * w, 1 * w);
        ctx.fill();
        ctx.lineWidth = w * 0.6;
        ctx.stroke();
        break;

      case 'modern':
        ctx.beginPath();
        ctx.moveTo(x + w * 1.5, y + w/2);
        ctx.lineTo(x + w * 5.5, y + w/2);
        ctx.lineTo(x + w * 6.5, y + w * 1.5);
        ctx.lineTo(x + w * 6.5, y + w * 5.5);
        ctx.lineTo(x + w * 5.5, y + w * 6.5);
        ctx.lineTo(x + w * 1.5, y + w * 6.5);
        ctx.lineTo(x + w/2, y + w * 5.5);
        ctx.lineTo(x + w/2, y + w * 1.5);
        ctx.closePath();
        ctx.stroke();
        break;

      case 'square':
      default:
        ctx.strokeRect(x + w/2, y + w/2, 6 * w, 6 * w);
        break;
    }
    ctx.restore();

    // Draw Ball
    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = style;

    switch (appState.design.eyeball) {
      case 'circle':
        ctx.arc(cX, cY, 1.6 * w, 0, 2 * Math.PI);
        ctx.fill();
        break;

      case 'rounded':
        ctx.roundRect(cX - 1.5 * w, cY - 1.5 * w, 3 * w, 3 * w, 0.8 * w);
        ctx.fill();
        break;

      case 'diamond':
        ctx.translate(cX, cY);
        ctx.rotate(45 * Math.PI / 180);
        ctx.fillRect(-1.2 * w, -1.2 * w, 2.4 * w, 2.4 * w);
        break;

      case 'star':
        ctx.translate(cX, cY);
        ctx.moveTo(0, -1.8 * w);
        ctx.quadraticCurveTo(0, 0, 1.8 * w, 0);
        ctx.quadraticCurveTo(0, 0, 0, 1.8 * w);
        ctx.quadraticCurveTo(0, 0, -1.8 * w, 0);
        ctx.quadraticCurveTo(0, 0, 0, -1.8 * w);
        ctx.closePath();
        ctx.fill();
        break;

      case 'square':
      default:
        ctx.fillRect(cX - 1.5 * w, cY - 1.5 * w, 3 * w, 3 * w);
        break;
    }
    ctx.restore();
  }

  // Draw Selected Logo Asset on Canvas
  function drawLogoAsset(x, y, size, opacity) {
    ctx.save();
    ctx.globalAlpha = opacity;

    let imgToDraw = null;

    if (appState.logo.activeId === 'custom') {
      imgToDraw = appState.logo.customImageObject;
    } else {
      imgToDraw = loadedBrandLogos[appState.logo.activeId];
    }

    if (imgToDraw && imgToDraw.complete) {
      if (appState.logo.placement !== 'watermark') {
        ctx.beginPath();
        ctx.fillStyle = appState.design.transparent ? '#ffffff' : appState.design.colorBg;
        ctx.roundRect(x - size/2 - 6, y - size/2 - 6, size + 12, size + 12, 10);
        ctx.fill();
      }
      ctx.drawImage(imgToDraw, x - size/2, y - size/2, size, size);
    }

    ctx.restore();
  }

  // Helper config string encoding
  function getEncodedContentOfConfig(config) {
    const type = config.contentType;
    const d = config.data;
    
    switch (type) {
      case 'text': return d.text || 'QRHOOK Text';
      case 'email': return `mailto:${d.emailTo}?subject=${encodeURIComponent(d.emailSubject)}&body=${encodeURIComponent(d.emailBody)}`;
      case 'phone': return `tel:${d.phone}`;
      case 'sms': return `sms:${d.smsPhone}:${encodeURIComponent(d.smsMsg)}`;
      case 'whatsapp': return `https://wa.me/${d.waPhone}?text=${encodeURIComponent(d.waMsg)}`;
      case 'wifi': return `WIFI:S:${d.wifiSsid};T:${d.wifiType};P:${d.wifiPass};;`;
      case 'vcard': return `BEGIN:VCARD\nVERSION:3.0\nN:${d.vcardLast};${d.vcardFirst};;;\nFN:${d.vcardFirst} ${d.vcardLast}\nORG:${d.vcardCompany}\nTITLE:${d.vcardTitle}\nTEL;TYPE=CELL:${d.vcardPhone}\nEMAIL;TYPE=WORK:${d.vcardEmail}\nURL:${d.vcardUrl}\nEND:VCARD`;
      case 'maps': return `https://maps.google.com/local?q=${d.mapsLat},${d.mapsLng}`;
      case 'pdf': return d.pdfUrl || 'https://qrhook.io/files/pdf';
      case 'app': return d.appStore || d.appPlay || 'https://qrhook.io/app';
      case 'social': return `https://instagram.com/${d.socialIg.replace('@','')}`;
      case 'url':
      default: return d.url || 'https://qrhook.io';
    }
  }

  // Generate URL/String based on Content type
  function getEncodedContent() {
    return getEncodedContentOfConfig(appState);
  }

  // Update scanability health badge
  function updateScanabilityStatus(N) {
    const badge = document.getElementById('preview-scan-badge');
    const label = document.getElementById('scanability-percent');
    
    let score = 100;
    if (appState.design.fillType !== 'solid') score -= 3;
    if (appState.design.shape !== 'square') score -= 5;
    if (appState.design.eyeframe !== 'square') score -= 2;
    if (appState.logo.activeId) {
      score -= Math.floor(appState.logo.size / 2.5);
    }

    badge.className = 'scanability-badge';
    if (score >= 90) {
      label.textContent = `Scanability: ${score}% - Excellent`;
    } else if (score >= 80) {
      badge.classList.add('warning');
      label.textContent = `Scanability: ${score}% - Warning`;
    } else {
      badge.classList.add('danger');
      label.textContent = `Scanability: ${score}% - Low (Check Eye Contrast)`;
    }
  }

  // ==========================================
  // LOGO & CUSTOM LOGO SELECTIONS
  // ==========================================

  function selectLogo(brandId) {
    appState.logo.activeId = brandId;
    document.querySelectorAll('.brand-card').forEach(card => {
      card.classList.toggle('selected', card.dataset.id === brandId);
    });
    
    document.getElementById('btn-remove-logo').style.display = 'block';
    drawQRCode();
  }

  // Remove Logo
  document.getElementById('btn-remove-logo').addEventListener('click', () => {
    appState.logo.activeId = null;
    document.querySelectorAll('.brand-card').forEach(card => card.classList.remove('selected'));
    document.getElementById('btn-remove-logo').style.display = 'none';
    drawQRCode();
  });

  // Custom Logo Upload
  document.getElementById('logo-file-upload').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        appState.logo.customUrl = event.target.result;
        
        const img = new Image();
        img.onload = () => {
          appState.logo.customImageObject = img;
          selectLogo('custom');
        };
        img.src = event.target.result;
      };
      reader.readAsDataURL(file);
    }
  });

  // Logo Size Slider
  const logoSizeSlider = document.getElementById('input-logo-size');
  logoSizeSlider.addEventListener('input', (e) => {
    appState.logo.size = parseInt(e.target.value);
    document.getElementById('label-val-logo-size').textContent = `${appState.logo.size}%`;
    drawQRCode();
  });

  // Logo placement mode change
  document.getElementById('logo-placement-mode').addEventListener('change', (e) => {
    appState.logo.placement = e.target.value;
    drawQRCode();
  });

  // Search Logos
  document.getElementById('logo-search-input').addEventListener('input', (e) => {
    renderBrandLogos(e.target.value);
  });

  // ==========================================
  // EVENT LISTENERS & STATE UPDATING
  // ==========================================

  // Content type navigation click
  document.querySelectorAll('.type-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.type-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const contentType = btn.dataset.type;
      appState.contentType = contentType;

      document.querySelectorAll('.input-type-fields').forEach(f => f.style.display = 'none');
      document.getElementById(`fields-${contentType}`).style.display = 'block';

      drawQRCode();
    });
  });

  // Listen to form input text changes
  const textInputsMapping = {
    'input-url': 'url',
    'input-text': 'text',
    'input-email-to': 'emailTo',
    'input-email-subject': 'emailSubject',
    'input-email-body': 'emailBody',
    'input-phone': 'phone',
    'input-sms-phone': 'smsPhone',
    'input-sms-msg': 'smsMsg',
    'input-wa-phone': 'waPhone',
    'input-wa-msg': 'waMsg',
    'input-wifi-ssid': 'wifiSsid',
    'input-wifi-pass': 'wifiPass',
    'input-vcard-first': 'vcardFirst',
    'input-vcard-last': 'vcardLast',
    'input-vcard-phone': 'vcardPhone',
    'input-vcard-email': 'vcardEmail',
    'input-vcard-company': 'vcardCompany',
    'input-vcard-title': 'vcardTitle',
    'input-vcard-url': 'vcardUrl',
    'input-pdf-url': 'pdfUrl',
    'input-app-store': 'appStore',
    'input-app-play': 'appPlay',
    'input-social-ig': 'socialIg',
    'input-social-tw': 'socialTw',
    'input-social-yt': 'socialYt',
    'input-maps-lat': 'mapsLat',
    'input-maps-lng': 'mapsLng'
  };

  Object.entries(textInputsMapping).forEach(([elemId, stateKey]) => {
    const elem = document.getElementById(elemId);
    if (elem) {
      elem.addEventListener('input', (e) => {
        appState.data[stateKey] = e.target.value;
        drawQRCode();
      });
    }
  });

  // Maps Address Lookup Simulator
  document.getElementById('input-maps-search').addEventListener('input', (e) => {
    const val = e.target.value;
    if (val.length > 5) {
      const mockLat = (34.0522 + (val.length % 5) * 0.12).toFixed(4);
      const mockLng = (-118.2437 - (val.length % 7) * 0.08).toFixed(4);
      document.getElementById('input-maps-lat').value = mockLat;
      document.getElementById('input-maps-lng').value = mockLng;
      appState.data.mapsLat = mockLat;
      appState.data.mapsLng = mockLng;
      drawQRCode();
    }
  });

  // Network Select option
  document.getElementById('input-wifi-type').addEventListener('change', (e) => {
    appState.data.wifiType = e.target.value;
    drawQRCode();
  });

  // Design Module shapes click
  document.querySelectorAll('#pattern-shapes-container .option-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('#pattern-shapes-container .option-card').forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      appState.design.shape = card.dataset.shape;
      drawQRCode();
    });
  });

  // Eye Frame shapes click
  document.querySelectorAll('#eye-frame-container .option-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('#eye-frame-container .option-card').forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      appState.design.eyeframe = card.dataset.eyeframe;
      drawQRCode();
    });
  });

  // Eye Ball shapes click
  document.querySelectorAll('#eye-ball-container .option-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('#eye-ball-container .option-card').forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      appState.design.eyeball = card.dataset.eyeball;
      drawQRCode();
    });
  });

  // Colors & Fills
  const fgPicker = document.getElementById('color-picker-fg');
  const fg2Picker = document.getElementById('color-picker-fg2');
  const bgPicker = document.getElementById('color-picker-bg');

  fgPicker.addEventListener('input', (e) => {
    appState.design.colorFg = e.target.value;
    document.getElementById('color-val-fg').textContent = e.target.value;
    drawQRCode();
  });
  fg2Picker.addEventListener('input', (e) => {
    appState.design.colorFg2 = e.target.value;
    document.getElementById('color-val-fg2').textContent = e.target.value;
    drawQRCode();
  });
  bgPicker.addEventListener('input', (e) => {
    appState.design.colorBg = e.target.value;
    document.getElementById('color-val-bg').textContent = e.target.value;
    drawQRCode();
  });

  // Fill type selector
  const fillTypeSelect = document.getElementById('color-fill-type');
  fillTypeSelect.addEventListener('change', (e) => {
    appState.design.fillType = e.target.value;
    const isGrad = ['linear', 'radial', 'mesh', 'dual'].includes(e.target.value);
    
    document.getElementById('gradient-color-container').style.display = isGrad ? 'block' : 'none';
    document.getElementById('gradient-angle-container').style.display = e.target.value === 'linear' ? 'block' : 'none';
    
    drawQRCode();
  });

  // Gradient Angle Range Slider
  document.getElementById('input-gradient-angle').addEventListener('input', (e) => {
    appState.design.gradientAngle = parseInt(e.target.value);
    document.getElementById('label-val-angle').textContent = `${appState.design.gradientAngle}°`;
    drawQRCode();
  });

  // Transparent Background Toggle
  document.getElementById('toggle-transparent-bg').addEventListener('change', (e) => {
    appState.design.transparent = e.target.checked;
    drawQRCode();
  });

  // Scan beam toggle
  document.getElementById('toggle-scan-beam').addEventListener('change', (e) => {
    const beam = document.getElementById('preview-scan-beam');
    beam.style.display = e.target.checked ? 'block' : 'none';
  });

  // AI Style Quick Presets Click
  document.querySelectorAll('.ai-card').forEach(card => {
    card.addEventListener('click', () => {
      const styleKey = card.dataset.preset;
      applyAiPreset(styleKey);
    });
  });

  // ==========================================
  // AI PRESETS LOGIC
  // ==========================================
  function applyAiPreset(key) {
    let preset = {};
    switch (key) {
      case 'luxury':
        preset = {
          shape: 'luxury', eyeframe: 'diamond', eyeball: 'diamond',
          fillType: 'linear', colorFg: '#D4AF37', colorFg2: '#AA7C11', colorBg: '#050816'
        };
        break;
      case 'restaurant':
        preset = {
          shape: 'bubble', eyeframe: 'rounded', eyeball: 'circle',
          fillType: 'radial', colorFg: '#F56565', colorFg2: '#C53030', colorBg: '#0B1020'
        };
        break;
      case 'agency':
        preset = {
          shape: 'hexagon', eyeframe: 'hexagon', eyeball: 'star',
          fillType: 'mesh', colorFg: '#4FACFE', colorFg2: '#00F2FE', colorBg: '#050816'
        };
        break;
      case 'ecommerce':
        preset = {
          shape: 'rounded', eyeframe: 'rounded', eyeball: 'rounded',
          fillType: 'linear', colorFg: '#667eea', colorFg2: '#764ba2', colorBg: '#0B1020'
        };
        break;
      case 'realestate':
        preset = {
          shape: 'diamond', eyeframe: 'square', eyeball: 'diamond',
          fillType: 'solid', colorFg: '#2C7A7B', colorBg: '#050816'
        };
        break;
      case 'healthcare':
        preset = {
          shape: 'dot', eyeframe: 'circle', eyeball: 'circle',
          fillType: 'solid', colorFg: '#3182CE', colorBg: '#050816'
        };
        break;
      case 'event':
        preset = {
          shape: 'pixel', eyeframe: 'corporate', eyeball: 'star',
          fillType: 'linear', colorFg: '#ED64A6', colorFg2: '#D53F8C', colorBg: '#050816'
        };
        break;
      case 'education':
        preset = {
          shape: 'square', eyeframe: 'square', eyeball: 'square',
          fillType: 'solid', colorFg: '#2B6CB0', colorBg: '#FFFFFF'
        };
        break;
      case 'corporate':
      default:
        preset = {
          shape: 'square', eyeframe: 'square', eyeball: 'square',
          fillType: 'solid', colorFg: '#1A202C', colorBg: '#FFFFFF'
        };
        break;
    }

    Object.assign(appState.design, preset);
    syncDesignControls();
    drawQRCode();
  }

  function syncDesignControls() {
    const d = appState.design;

    document.querySelectorAll('#pattern-shapes-container .option-card').forEach(c => {
      c.classList.toggle('active', c.dataset.shape === d.shape);
    });
    document.querySelectorAll('#eye-frame-container .option-card').forEach(c => {
      c.classList.toggle('active', c.dataset.eyeframe === d.eyeframe);
    });
    document.querySelectorAll('#eye-ball-container .option-card').forEach(c => {
      c.classList.toggle('active', c.dataset.eyeball === d.eyeball);
    });

    fillTypeSelect.value = d.fillType;
    fgPicker.value = d.colorFg;
    document.getElementById('color-val-fg').textContent = d.colorFg;
    
    if (d.colorFg2) {
      fg2Picker.value = d.colorFg2;
      document.getElementById('color-val-fg2').textContent = d.colorFg2;
    }
    
    bgPicker.value = d.colorBg;
    document.getElementById('color-val-bg').textContent = d.colorBg;

    document.getElementById('toggle-transparent-bg').checked = d.transparent;

    const isGrad = ['linear', 'radial', 'mesh', 'dual'].includes(d.fillType);
    document.getElementById('gradient-color-container').style.display = isGrad ? 'block' : 'none';
    document.getElementById('gradient-angle-container').style.display = d.fillType === 'linear' ? 'block' : 'none';
  }

  // ==========================================
  // TEMPLATES LOADER
  // ==========================================
  function applyTemplate(tmpl) {
    const c = tmpl.config;

    appState.contentType = c.type;
    
    document.querySelectorAll('.type-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.type === c.type);
    });
    document.querySelectorAll('.input-type-fields').forEach(f => f.style.display = 'none');
    document.getElementById(`fields-${c.type}`).style.display = 'block';

    Object.assign(appState.data, c.data);
    
    Object.entries(c.data).forEach(([key, val]) => {
      const inputId = Object.keys(textInputsMapping).find(k => textInputsMapping[k] === key);
      if (inputId) {
        document.getElementById(inputId).value = val;
      }
    });

    Object.assign(appState.design, c.design);
    syncDesignControls();

    appState.logo.activeId = c.logo;
    appState.logo.size = c.logoSize;
    appState.logo.placement = c.logoMode;

    document.getElementById('input-logo-size').value = c.logoSize;
    document.getElementById('label-val-logo-size').textContent = `${c.logoSize}%`;
    document.getElementById('logo-placement-mode').value = c.logoMode;

    document.querySelectorAll('.brand-card').forEach(card => {
      card.classList.toggle('selected', card.dataset.id === c.logo);
    });
    document.getElementById('btn-remove-logo').style.display = c.logo ? 'block' : 'none';

    drawQRCode();
    document.getElementById('builder-studio').scrollIntoView({ behavior: 'smooth' });
  }

  // ==========================================
  // DOWNLOAD & SHARE EXPORTS
  // ==========================================

  // Download PNG
  document.getElementById('btn-download-png').addEventListener('click', () => {
    checkAndIncrementUsage(() => {
      const dataURL = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `qrhook-${appState.contentType}-${Date.now()}.png`;
      link.href = dataURL;
      link.click();
    });
  });

  // Download SVG
  document.getElementById('btn-download-svg').addEventListener('click', () => {
    checkAndIncrementUsage(() => {
      const ecLevel = appState.logo.activeId ? 'H' : 'M';
      const qr = qrcode(0, ecLevel);
      qr.addData(getEncodedContent());
      qr.make();
      
      const N = qr.getModuleCount();
      let svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${N*10} ${N*10}" width="512" height="512">`;
      if (!appState.design.transparent) {
        svgContent += `<rect width="100%" height="100%" fill="${appState.design.colorBg}"/>`;
      }
      let pathData = '';
      for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {
          const isEye = (r < 7 && c < 7) || (r < 7 && c >= N - 7) || (r >= N - 7 && c < 7);
          if (qr.isDark(r, c) && !isEye) {
            pathData += `M${c*10},${r*10}h10v10h-10z `;
          }
        }
      }
      svgContent += `<path d="${pathData}" fill="${appState.design.colorFg}"/>`;
      const eyePath = 'M0,0h70v70h-70zm10,10v50h50v-50zm10,10h30v30h-30z';
      svgContent += `<path d="${eyePath}" transform="translate(0,0)" fill="${appState.design.colorFg}"/>`;
      svgContent += `<path d="${eyePath}" transform="translate(${(N-7)*10},0)" fill="${appState.design.colorFg}"/>`;
      svgContent += `<path d="${eyePath}" transform="translate(0,${(N-7)*10})" fill="${appState.design.colorFg}"/>`;
      svgContent += `</svg>`;

      const blob = new Blob([svgContent], {type: 'image/svg+xml;charset=utf-8'});
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.download = `qrhook-${appState.contentType}-${Date.now()}.svg`;
      link.href = url;
      link.click();
      URL.revokeObjectURL(url);
    });
  });

  // Copy embed HTML
  document.getElementById('btn-copy-embed').addEventListener('click', () => {
    checkAndIncrementUsage(() => {
      const snippet = `<img src="https://api.qrhook.io/v1/qr?data=${encodeURIComponent(getEncodedContent())}&shape=${appState.design.shape}&color=${encodeURIComponent(appState.design.colorFg)}" alt="QRHOOK Scannable Code" style="border-radius:12px; width:200px; height:200px;" />`;
      navigator.clipboard.writeText(snippet).then(() => {
        const btn = document.getElementById('btn-copy-embed');
        const oldTxt = btn.textContent;
        btn.textContent = 'Copied Snippet!';
        btn.style.borderColor = '#10B981';
        setTimeout(() => {
          btn.textContent = oldTxt;
          btn.style.borderColor = '';
        }, 2000);
      });
    });
  });

  // Print QR
  document.getElementById('btn-print-qr').addEventListener('click', () => {
    checkAndIncrementUsage(() => {
      const printWindow = window.open('', '_blank');
      printWindow.document.write(`
        <html>
        <head><title>Print QR Code - QRHOOK</title></head>
        <body style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:100vh; font-family:sans-serif;">
          <h2>Scan this QR Code</h2>
          <img src="${canvas.toDataURL('image/png')}" style="width:350px; height:350px;" />
          <p style="margin-top:20px; color:#666;">Generated dynamically using QRHOOK Studio.</p>
          <script>window.onload = function() { window.print(); window.close(); }</script>
        </body>
        </html>
      `);
      printWindow.document.close();
    });
  });

  // ==========================================
  // REAL-TIME ANALYTICS DASHBOARD SVG GRAPHS
  // ==========================================

  const trafficData = {
    '24h': [210, 240, 220, 270, 310, 390, 350, 420, 480, 510, 490, 550, 620, 580, 660, 710, 680, 750, 820, 890, 850, 940, 910, 1024],
    '7d': [2800, 3400, 3100, 3900, 4200, 4800, 5200],
    '30d': [12000, 14000, 13200, 15400, 16800, 16000, 18500, 19200, 18000, 21000]
  };

  const trafficLabels = {
    '24h': ['12 AM', '2 AM', '4 AM', '6 AM', '8 AM', '10 AM', '12 PM', '2 PM', '4 PM', '6 PM', '8 PM', '10 PM'],
    '7d': ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    '30d': ['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4']
  };

  const deviceData = [
    { label: 'iOS Mobile', val: 55, color: '#4FACFE' },
    { label: 'Android Mobile', val: 35, color: '#00F2FE' },
    { label: 'Desktop OS', val: 8, color: '#A0AEC0' },
    { label: 'Others/Tablet', val: 2, color: '#4A5568' }
  ];

  const geoData = [
    { label: 'United States', scans: 450, width: '85%' },
    { label: 'Germany', scans: 280, width: '60%' },
    { label: 'United Kingdom', scans: 190, width: '45%' },
    { label: 'Japan', scans: 110, width: '30%' },
    { label: 'France', scans: 85, width: '20%' }
  ];

  function drawTrafficChart(rangeKey = '24h') {
    const wrapper = document.getElementById('traffic-chart-wrapper');
    if (!wrapper) return;
    wrapper.innerHTML = '';

    const data = trafficData[rangeKey];
    const labels = trafficLabels[rangeKey];
    const maxVal = Math.max(...data) * 1.1;

    const width = wrapper.clientWidth || 400;
    const height = wrapper.clientHeight || 220;
    const paddingX = 40;
    const paddingY = 30;

    let pathCoords = [];
    
    let svgHtml = `<svg class="chart-svg" viewBox="0 0 ${width} ${height}">
      <defs>
        <linearGradient id="chart-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#4FACFE" />
          <stop offset="100%" stop-color="#00F2FE" />
        </linearGradient>
        <linearGradient id="chart-area-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="rgba(79, 172, 254, 0.25)" />
          <stop offset="100%" stop-color="rgba(0, 242, 254, 0)" />
        </linearGradient>
      </defs>
    `;

    for (let i = 0; i <= 4; i++) {
      const y = paddingY + (i / 4) * (height - 2 * paddingY);
      svgHtml += `<line class="chart-grid-line" x1="${paddingX}" y1="${y}" x2="${width - paddingX}" y2="${y}" />`;
    }

    data.forEach((val, i) => {
      const x = paddingX + (i / (data.length - 1)) * (width - 2 * paddingX);
      const y = height - paddingY - (val / maxVal) * (height - 2 * paddingY);
      pathCoords.push({ x, y });
    });

    let dLine = `M ${pathCoords[0].x} ${pathCoords[0].y}`;
    let dArea = `M ${pathCoords[0].x} ${height - paddingY} L ${pathCoords[0].x} ${pathCoords[0].y}`;
    
    for (let i = 1; i < pathCoords.length; i++) {
      dLine += ` L ${pathCoords[i].x} ${pathCoords[i].y}`;
      dArea += ` L ${pathCoords[i].x} ${pathCoords[i].y}`;
    }

    dArea += ` L ${pathCoords[pathCoords.length - 1].x} ${height - paddingY} Z`;

    svgHtml += `<path class="chart-area-path" d="${dArea}" />`;
    svgHtml += `<path class="chart-line-path" d="${dLine}" />`;

    pathCoords.forEach((node, idx) => {
      if (rangeKey !== '24h' || idx % 2 === 0) {
        svgHtml += `<circle class="chart-node" cx="${node.x}" cy="${node.y}" r="4" data-val="${data[idx]}"></circle>`;
      }
    });

    labels.forEach((lbl, idx) => {
      const x = paddingX + (idx / (labels.length - 1)) * (width - 2 * paddingX);
      svgHtml += `<text class="chart-axis-text" x="${x}" y="${height - 10}" text-anchor="middle">${lbl}</text>`;
    });

    svgHtml += `</svg>`;
    wrapper.innerHTML = svgHtml;
  }

  function drawDeviceChart() {
    const wrapper = document.getElementById('device-chart-wrapper');
    if (!wrapper) return;
    wrapper.innerHTML = '';

    const width = wrapper.clientWidth || 300;
    const height = wrapper.clientHeight || 180;
    const cX = width / 2.5;
    const cY = height / 2;
    const r = 50;

    let svgHtml = `<svg class="chart-svg" viewBox="0 0 ${width} ${height}">`;
    let accumAngle = -Math.PI / 2;

    deviceData.forEach((slice, idx) => {
      const sliceAngle = (slice.val / 100) * (2 * Math.PI);
      const x1 = cX + r * Math.cos(accumAngle);
      const y1 = cY + r * Math.sin(accumAngle);
      
      accumAngle += sliceAngle;
      
      const x2 = cX + r * Math.cos(accumAngle);
      const y2 = cY + r * Math.sin(accumAngle);
      
      const largeArcFlag = slice.val > 50 ? 1 : 0;
      
      svgHtml += `<path d="M ${cX} ${cY} L ${x1} ${y1} A ${r} ${r} 0 ${largeArcFlag} 1 ${x2} ${y2} Z" fill="${slice.color}" stroke="#121826" stroke-width="2" />`;
    });

    svgHtml += `<circle cx="${cX}" cy="${cY}" r="32" fill="#121826" />`;

    deviceData.forEach((slice, idx) => {
      const legendX = cX + r + 30;
      const legendY = cY - 40 + idx * 22;
      svgHtml += `
        <rect x="${legendX}" y="${legendY - 8}" width="12" height="12" rx="3" fill="${slice.color}" />
        <text x="${legendX + 18}" y="${legendY + 2}" fill="#D9E6FF" font-size="11" font-family="Outfit">${slice.label} (${slice.val}%)</text>
      `;
    });

    svgHtml += `</svg>`;
    wrapper.innerHTML = svgHtml;
  }

  function drawGeoChart() {
    const wrapper = document.getElementById('geo-chart-wrapper');
    if (!wrapper) return;
    wrapper.innerHTML = '';

    const width = wrapper.clientWidth || 300;
    const height = wrapper.clientHeight || 180;

    let svgHtml = `<svg class="chart-svg" viewBox="0 0 ${width} ${height}">
      <defs>
        <linearGradient id="bar-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#4FACFE" />
          <stop offset="100%" stop-color="#00F2FE" />
        </linearGradient>
      </defs>
    `;

    geoData.forEach((item, idx) => {
      const y = 15 + idx * 32;
      const barWidth = (width - 150) * (parseInt(item.width) / 100);
      
      svgHtml += `
        <text x="10" y="${y + 12}" fill="#D9E6FF" font-size="11" font-family="Outfit" font-weight="500">${item.label}</text>
        <rect class="chart-bar" x="120" y="${y}" width="${barWidth}" height="14" />
        <text x="${125 + barWidth}" y="${y + 12}" fill="#8E9BB5" font-size="10" font-family="Outfit">${item.scans} scans</text>
      `;
    });

    svgHtml += `</svg>`;
    wrapper.innerHTML = svgHtml;
  }

  function refreshCharts() {
    drawTrafficChart(appState.activeAnalyticsRange);
    drawDeviceChart();
    drawGeoChart();
  }

  document.querySelectorAll('.dash-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.dash-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      appState.activeAnalyticsRange = btn.dataset.range;
      drawTrafficChart(appState.activeAnalyticsRange);
    });
  });

  setTimeout(refreshCharts, 200);

  window.addEventListener('resize', () => {
    refreshCharts();
  });

  // ==========================================
  // REAL-TIME SCANS MONITORED TICKER FEED
  // ==========================================
  const feedList = document.getElementById('realtime-scans-feed');
  const countries = [
    { name: 'United States', flag: '🇺🇸', city: 'New York' },
    { name: 'United Kingdom', flag: '🇬🇧', city: 'London' },
    { name: 'Germany', flag: '🇩🇪', city: 'Berlin' },
    { name: 'Japan', flag: '🇯🇵', city: 'Tokyo' },
    { name: 'France', flag: '🇫🇷', city: 'Paris' },
    { name: 'Canada', flag: '🇨🇦', city: 'Toronto' },
    { name: 'Australia', flag: '🇦🇺', city: 'Sydney' }
  ];
  const scanDevices = ['iPhone (iOS 18)', 'Samsung Galaxy (Android 15)', 'Pixel 9 (Android 15)', 'Safari Mac (OSX)', 'Chrome Windows'];

  function addMockScanFeedItem() {
    if (!feedList) return;
    const c = countries[Math.floor(Math.random() * countries.length)];
    const d = scanDevices[Math.floor(Math.random() * scanDevices.length)];
    const campaigns = ['Restaurant Menu', 'Creative Portfolio', 'vCard Alex', 'App Download Portal', 'Guest WiFi', 'Product Launch'];
    const camp = campaigns[Math.floor(Math.random() * campaigns.length)];

    const item = document.createElement('div');
    item.className = 'feed-item';
    item.innerHTML = `
      <div class="feed-item-left">
        <span class="feed-flag">${c.flag}</span>
        <div class="feed-info">
          <span class="feed-campaign">${camp}</span>
          <span class="feed-device">${d}</span>
        </div>
      </div>
      <div class="feed-item-right">
        <span class="feed-time">Just Now</span>
        <span class="feed-loc">${c.city}, ${c.name.slice(0,3).toUpperCase()}</span>
      </div>
    `;

    feedList.insertBefore(item, feedList.firstChild);
    if (feedList.children.length > 5) {
      feedList.removeChild(feedList.lastChild);
    }

    incrementDashboardCounters();
  }

  function incrementDashboardCounters() {
    const totalNode = document.getElementById('stat-total-scans');
    const uniqueNode = document.getElementById('stat-unique-scans');
    if (!totalNode || !uniqueNode) return;
    
    let totalVal = parseInt(totalNode.textContent.replace(/,/g, ''));
    let uniqueVal = parseInt(uniqueNode.textContent.replace(/,/g, ''));

    totalVal += 1;
    if (Math.random() > 0.4) uniqueVal += 1;

    totalNode.textContent = totalVal.toLocaleString();
    uniqueNode.textContent = uniqueVal.toLocaleString();
  }

  if (feedList) {
    for (let i = 0; i < 4; i++) {
      addMockScanFeedItem();
    }
    setInterval(addMockScanFeedItem, 4000);
  }

  // ==========================================
  // DEVELOPER API DOCS INTERACTION
  // ==========================================
  const apiSnippets = {
    curl: `<span class="comment"># Generate a custom dynamic QRHOOK programmatically</span>
<span class="keyword">curl</span> -X POST "https://api.qrhook.io/v1/qr" \\
  -H <span class="string">"Authorization: Bearer qh_live_92f8a..."</span> \\
  -H <span class="string">"Content-Type: application/json"</span> \\
  -d <span class="string">'{
    "url": "https://qrhook.io/your-campaign",
    "design": {
      "shape": "bubble",
      "color": "#4FACFE",
      "eyeStyle": "rounded"
    }
  }'</span>`,

    node: `<span class="keyword">const</span> axios = <span class="function">require</span>(<span class="string">'axios'</span>);

<span class="comment">// Create dynamic QR configuration</span>
axios.<span class="function">post</span>(<span class="string">'https://api.qrhook.io/v1/qr'</span>, {
  url: <span class="string">'https://qrhook.io/your-campaign'</span>,
  design: {
    shape: <span class="string">'bubble'</span>,
    colorFg: <span class="string">'#4FACFE'</span>,
    eyeframe: <span class="string">'rounded'</span>
  }
}, {
  headers: { <span class="string">'Authorization'</span>: <span class="string">'Bearer qh_live_92f8a...'</span> }
})
.<span class="function">then</span>(res => console.<span class="function">log</span>(res.data.embedUrl))
.<span class="function">catch</span>(err => console.<span class="function">error</span>(err));`,

    python: `<span class="keyword">import</span> requests

api_url = <span class="string">"https://api.qrhook.io/v1/qr"</span>
headers = {
    <span class="string">"Authorization"</span>: <span class="string">"Bearer qh_live_92f8a..."</span>,
    <span class="string">"Content-Type"</span>: <span class="string">"application/json"</span>
}
payload = {
    <span class="string">"url"</span>: <span class="string">"https://qrhook.io/your-campaign"</span>,
    <span class="string">"design"</span>: {
        <span class="string">"shape"</span>: <span class="string">"bubble"</span>,
        <span class="string">"color"</span>: <span class="string">"#4FACFE"</span>
    }
}

response = requests.<span class="function">post</span>(api_url, json=payload, headers=headers)
print(response.json()[<span class="string">"embedUrl"</span>])`
  };

  const codeContainer = document.getElementById('api-code-content');

  function renderApiSnippet(lang) {
    if (codeContainer) codeContainer.innerHTML = apiSnippets[lang];
  }
  renderApiSnippet('curl'); 

  document.querySelectorAll('.api-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.api-tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderApiSnippet(btn.dataset.lang);
    });
  });

  // ==========================================
  // CURSOR FOLLOW GLOW EFFECTS
  // ==========================================
  
  function updateCursorGlowPosition(e, card) {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  }

  document.addEventListener('mousemove', (e) => {
    const cards = document.querySelectorAll('.glow-card, .btn');
    cards.forEach(card => {
      const rect = card.getBoundingClientRect();
      if (
        e.clientX >= rect.left && e.clientX <= rect.right &&
        e.clientY >= rect.top && e.clientY <= rect.bottom
      ) {
        updateCursorGlowPosition(e, card);
      }
    });
  });

  // ==========================================
  // STATS COUNTERS SCROLL REVEAL ANIMATION
  // ==========================================
  
  const counterElements = document.querySelectorAll('.counter-num');
  let counterAnimated = false;

  function runCounterAnimations() {
    counterElements.forEach(counter => {
      const target = parseFloat(counter.getAttribute('data-target'));
      const duration = 2000; 
      const steps = 60;
      const stepValue = target / steps;
      const stepDuration = duration / steps;
      const decimals = parseInt(counter.getAttribute('data-decimals') || '0');
      const suffix = counter.getAttribute('data-suffix') || '';

      let current = 0;
      let countStep = 0;

      const timer = setInterval(() => {
        current += stepValue;
        countStep++;
        
        if (countStep >= steps) {
          clearInterval(timer);
          counter.textContent = target.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;
        } else {
          counter.textContent = current.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;
        }
      }, stepDuration);
    });
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !counterAnimated) {
        counterAnimated = true;
        runCounterAnimations();
      }
    });
  }, { threshold: 0.5 });

  const trustBar = document.querySelector('.trust-bar');
  if (trustBar) {
    observer.observe(trustBar);
  }

  // ==========================================
  // MOBILE NAVIGATION & SCROLL EVENTS
  // ==========================================
  const header = document.getElementById('header');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    mobileToggle.textContent = navMenu.classList.contains('active') ? '✕' : '☰';
  });

  document.querySelectorAll('#nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      mobileToggle.textContent = '☰';
    });
  });

  // Accordion Expand/Collapse Logic for Builder Controls
  document.querySelectorAll('.control-group-title').forEach(title => {
    title.addEventListener('click', () => {
      const parent = title.parentElement;
      parent.classList.toggle('collapsed');
    });
  });

  // ==========================================
  // PRICING BILLING ANNUALLY SWITCHER
  // ==========================================
  const billingToggle = document.getElementById('pricing-billing-toggle');
  const proPrice = document.getElementById('price-pro-amount');
  const entPrice = document.getElementById('price-ent-amount');
  const proPeriod = document.getElementById('price-pro-period');
  const entPeriod = document.getElementById('price-ent-period');

  if (billingToggle) {
    billingToggle.addEventListener('change', (e) => {
      const isYearly = e.target.checked;
      
      document.getElementById('billing-monthly').classList.toggle('active', !isYearly);
      document.getElementById('billing-yearly').classList.toggle('active', isYearly);

      if (isYearly) {
        proPrice.textContent = '$11';
        proPeriod.textContent = '/ month, billed yearly';
        entPrice.textContent = '$31';
        entPeriod.textContent = '/ month, billed yearly';
      } else {
        proPrice.textContent = '$14';
        proPeriod.textContent = '/ month';
        entPrice.textContent = '$39';
        entPeriod.textContent = '/ month';
      }
    });
  }

  // ==========================================
  // INTERACTIVE WALKTHROUGH DEMO MODAL
  // ==========================================
  const modalOverlay = document.getElementById('demo-modal');
  const watchDemoBtn = document.getElementById('watch-demo-btn');
  const modalClose = document.getElementById('modal-close');
  const playBtn = document.getElementById('modal-play-btn');

  watchDemoBtn.addEventListener('click', () => {
    modalOverlay.classList.add('active');
  });

  modalClose.addEventListener('click', () => {
    modalOverlay.classList.remove('active');
  });

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      modalOverlay.classList.remove('active');
    }
  });

  if (playBtn) {
    playBtn.addEventListener('click', () => {
      const videoBox = document.querySelector('.demo-video-placeholder');
      videoBox.innerHTML = `
        <div style="width:100%; height:100%; display:flex; align-items:center; justify-content:center; background:#000; position:relative;">
          <span style="color:var(--accent-sec); font-family:var(--font-display); font-size:1.4rem; animation:pulse-glow 1.5s infinite;">🎥 Streaming walkthrough demo video...</span>
          <button class="btn btn-secondary" id="reset-video-btn" style="position:absolute; bottom:20px; z-index:10;">Stop Video</button>
        </div>
      `;
      
      document.getElementById('reset-video-btn').addEventListener('click', () => {
        videoBox.innerHTML = `
          <button class="demo-play-btn" id="modal-play-btn">▶</button>
          <h3 style="font-family: var(--font-display); font-size: 1.5rem;">QRHOOK 2.0 Walkthrough</h3>
          <p style="max-width: 400px; text-align: center; font-size: 0.9rem; color: var(--text-secondary);">
            Experience how our real-time scanning analytics and vector personalization engine integrates directly into enterprise software.
          </p>
        `;
        setTimeout(() => {
          document.getElementById('modal-play-btn').addEventListener('click', arguments.callee);
        }, 100);
      });
    });
  }

  // ==========================================
  // INITIALIZE STAGE
  // ==========================================
  checkActiveSession().then(() => {
    drawQRCode();
  });

});
