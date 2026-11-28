import { waLink } from '../data/site';

export default function WhatsAppButton() {
  return (
    <a href={waLink('Hello, I want to know more about your holiday packages.')} className="whatsapp-float" target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
      <i className="bi bi-whatsapp"></i>
    </a>
  );
}
