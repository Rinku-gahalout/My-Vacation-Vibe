import { useState } from 'react';
import { waLink } from '../data/site';

export default function EnquiryForm({ tourName = '', title = 'Quick Enquiry', compact = false }) {
  const empty = { name: '', phone: '', email: '', date: '', travellers: '2', message: '' };
  const [f, setF] = useState(empty);
  const [sent, setSent] = useState(false);
  const on = (e) => setF({ ...f, [e.target.name]: e.target.value });

  // Opens WhatsApp with the enquiry filled in. Swap for EmailJS / your API when ready.
  const submit = (e) => {
    e.preventDefault();
    const text = `New Enquiry${tourName ? ' - ' + tourName : ''}\nName: ${f.name}\nPhone: ${f.phone}\nEmail: ${f.email}\nTravel date: ${f.date || 'Not decided'}\nTravellers: ${f.travellers}\nMessage: ${f.message}`;
    window.open(waLink(text), '_blank');
    setSent(true);
    setF(empty);
  };

  return (
    <form className="enquiry-form" onSubmit={submit}>
      <h4>{title}</h4>
      {sent && <div className="alert alert-success py-2">Thanks! Your enquiry was opened in WhatsApp.</div>}
      <div className="row g-3">
        <div className={compact ? 'col-12' : 'col-md-6'}><input className="form-control" name="name" value={f.name} onChange={on} placeholder="Full name *" required /></div>
        <div className={compact ? 'col-12' : 'col-md-6'}><input className="form-control" name="phone" value={f.phone} onChange={on} placeholder="Phone number *" required /></div>
        <div className="col-12"><input className="form-control" type="email" name="email" value={f.email} onChange={on} placeholder="Email address" /></div>
        <div className="col-6"><input className="form-control" type="date" name="date" value={f.date} onChange={on} /></div>
        <div className="col-6">
          <select className="form-select" name="travellers" value={f.travellers} onChange={on}>
            {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => <option key={n} value={n}>{n} Traveller{n > 1 ? 's' : ''}</option>)}
          </select>
        </div>
        <div className="col-12"><textarea className="form-control" rows={compact ? 3 : 4} name="message" value={f.message} onChange={on} placeholder="Tell us your requirements" /></div>
        <div className="col-12"><button className="btn btn-orange w-100 btn-lg">Send Enquiry</button></div>
      </div>
    </form>
  );
}
