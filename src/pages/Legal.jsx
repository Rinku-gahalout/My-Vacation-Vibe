import PageHeader from '../components/PageHeader';

export default function Legal({ kind }) {
  const privacy = kind === 'privacy';
  return (
    <>
      <PageHeader title={privacy ? 'Privacy Policy' : 'Terms & Conditions'} />
      <section className="py-section">
        <div className="container" style={{ maxWidth: 850 }}>
          <p className="text-muted">Replace this placeholder text with your own legal content.</p>
          {privacy ? (
            <>
              <h5>Information We Collect</h5>
              <p>We collect your name, phone, email and travel preferences when you submit an enquiry so we can prepare quotes and bookings.</p>
              <h5>How We Use It</h5>
              <p>Your information is used only to respond to your enquiry, process bookings and share relevant offers. We do not sell your data.</p>
            </>
          ) : (
            <>
              <h5>Bookings & Payments</h5>
              <p>A booking is confirmed once the required payment is received. Prices are subject to availability and may change until confirmed.</p>
              <h5>Cancellations & Refunds</h5>
              <p>Cancellation charges depend on supplier policies and the time before departure. Details are shared at the time of booking.</p>
            </>
          )}
        </div>
      </section>
    </>
  );
}
