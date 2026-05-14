import { MessageCircle } from 'lucide-react';
import { getGeneralWhatsAppUrl } from '../utils/helpers';

export default function WhatsAppButton() {
  return (
    <a
      href={getGeneralWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-wa"
      aria-label="Chat WhatsApp"
    >
      <MessageCircle size={26} />
      <span className="wa-tooltip">Chat kami di WhatsApp</span>
    </a>
  );
}
