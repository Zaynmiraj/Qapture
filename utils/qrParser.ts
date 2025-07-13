import { WiFiQRData, VCardData } from '@/types';

export const parseWiFiQR = (data: string): WiFiQRData | null => {
  const wifiRegex = /^WIFI:T:([^;]*);S:([^;]*);P:([^;]*);H:([^;]*);?$/;
  const match = data.match(wifiRegex);
  
  if (match) {
    return {
      security: match[1] || 'WPA',
      ssid: match[2] || '',
      password: match[3] || '',
      hidden: match[4] === 'true',
    };
  }
  return null;
};

export const parseVCard = (data: string): VCardData | null => {
  if (!data.startsWith('BEGIN:VCARD')) return null;
  
  const vcard: VCardData = {};
  const lines = data.split('\n');
  
  for (const line of lines) {
    if (line.startsWith('FN:')) {
      vcard.name = line.substring(3);
    } else if (line.startsWith('TEL:')) {
      vcard.phone = line.substring(4);
    } else if (line.startsWith('EMAIL:')) {
      vcard.email = line.substring(6);
    } else if (line.startsWith('ORG:')) {
      vcard.organization = line.substring(4);
    } else if (line.startsWith('URL:')) {
      vcard.url = line.substring(4);
    }
  }
  
  return vcard;
};

export const isValidURL = (string: string): boolean => {
  try {
    new URL(string);
    return true;
  } catch (_) {
    return false;
  }
};

export const getQRType = (data: string): string => {
  if (data.startsWith('WIFI:')) return 'WiFi';
  if (data.startsWith('BEGIN:VCARD')) return 'Contact';
  if (isValidURL(data)) return 'URL';
  if (data.startsWith('mailto:')) return 'Email';
  if (data.startsWith('tel:')) return 'Phone';
  if (data.startsWith('sms:')) return 'SMS';
  return 'Text';
};