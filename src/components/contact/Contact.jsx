import { useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { Toaster, toast } from 'react-hot-toast';
import { Mail, Phone, MapPin, Send, Copy, Check } from 'lucide-react';
import { FaGithub, FaLinkedin, FaFacebookSquare, FaWhatsapp } from 'react-icons/fa';
import SectionHeading from '../shared/SectionHeading';

/**
 * بيانات التواصل — عدّل هنا بس.
 * أي حقل تسيبه "" بيختفي من الصفحة تلقائياً.
 */
const CONTACT = {
  email: '',                                  // ← حط إيميلك هنا
  phone: '+20 106 258 8052',
  whatsapp: 'https://wa.me/201062588052',
  location: '',                               // ← مثال: "Cairo, Egypt · Remote"
};

const SOCIALS = [
  { name: 'GitHub',   icon: FaGithub,         href: 'https://github.com/hazemsaad231' },
  { name: 'LinkedIn', icon: FaLinkedin,       href: 'https://www.linkedin.com/in/hazem-saad-719083282' },
  { name: 'WhatsApp', icon: FaWhatsapp,       href: 'https://wa.me/201062588052' },
  { name: 'Facebook', icon: FaFacebookSquare, href: 'https://www.facebook.com/hazem.mahisin' },
];

const inputClasses = `w-full bg-slate-900/60 border border-slate-700 rounded-xl px-4 py-3.5
                      text-white placeholder:text-slate-500 text-sm
                      focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/25
                      transition-all duration-300`;

/* كارت طريقة تواصل — بزرار نسخ لو فيه قيمة تتنسخ */
const ContactCard = ({ icon: Icon, label, value, href, copyValue }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(copyValue);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error('Could not copy');
    }
  };

  return (
    <div className="group flex items-center gap-4 bg-slate-900/60 border border-slate-800 rounded-2xl p-4
                    hover:border-primary/50 transition-all duration-300">
      <span className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center flex-shrink-0">
        <Icon size={20} className="text-primary" />
      </span>

      <div className="min-w-0 flex-1">
        <p className="text-xs uppercase tracking-wider text-slate-500">{label}</p>
        {href ? (
          <a
            href={href}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel="noopener noreferrer"
            className="text-slate-200 hover:text-primary transition-colors text-sm font-medium break-all"
          >
            {value}
          </a>
        ) : (
          <p className="text-slate-200 text-sm font-medium break-all">{value}</p>
        )}
      </div>

      {copyValue && (
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy ${label}`}
          className="p-2 rounded-lg text-slate-500 hover:text-primary hover:bg-slate-800 transition-colors flex-shrink-0"
        >
          {copied ? <Check size={16} className="text-green-400" /> : <Copy size={16} />}
        </button>
      )}
    </div>
  );
};

ContactCard.propTypes = {
  icon: PropTypes.elementType.isRequired,
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  href: PropTypes.string,
  copyValue: PropTypes.string,
};

function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const [nameError, setNameError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [messageError, setMessageError] = useState(false);

  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    setNameError(name === '');
    setEmailError(email === '');
    setMessageError(message === '');
    if (form.current) {
      emailjs.sendForm("service_d4zl58r", "template_88st5sc", form.current, "4FaHP8sRoJMBOwwjc")
        .then(() => toast.success("Email sent successfully"))
        .catch((error) => console.error("Error sending email:", error),
        );
      setEmail('');
      setMessage('');
      setName('');
    }
  };

  return (
    <>
      <Toaster
        position="bottom-center"
        toastOptions={{
          style: { background: '#0f172a', color: '#fff', border: '1px solid #1e293b' },
        }}
      />

      <section id="contact" className="section">
        <div className="section-container">
          {/* ===== Header ===== */}
          <SectionHeading
            title="Contact Me"
            subtitle="Got a project waiting to be realized? Let's collaborate and make it happen."
          />

          <div className="grid lg:grid-cols-5 gap-8">

            {/* ===== Contact methods ===== */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-2 flex flex-col gap-4"
            >
              <div className="mb-2">
                <h2 className="text-xl font-bold text-white mb-2">Let&apos;s talk</h2>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Reach out through any of these — or send a message with the form and I&apos;ll get back to you.
                </p>
              </div>

              {CONTACT.email && (
                <ContactCard
                  icon={Mail}
                  label="Email"
                  value={CONTACT.email}
                  href={`mailto:${CONTACT.email}`}
                  copyValue={CONTACT.email}
                />
              )}

              {CONTACT.phone && (
                <ContactCard
                  icon={Phone}
                  label="Phone"
                  value={CONTACT.phone}
                  href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}
                  copyValue={CONTACT.phone}
                />
              )}

              {CONTACT.whatsapp && (
                <ContactCard
                  icon={FaWhatsapp}
                  label="WhatsApp"
                  value="Chat on WhatsApp"
                  href={CONTACT.whatsapp}
                />
              )}

              {CONTACT.location && (
                <ContactCard icon={MapPin} label="Location" value={CONTACT.location} />
              )}

              {/* --- Socials --- */}
              <div className="mt-4">
                <p className="text-xs uppercase tracking-wider text-slate-500 mb-3">Find me on</p>
                <div className="flex gap-3">
                  {SOCIALS.map(({ name, icon: Icon, href }) => (
                    <motion.a
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={name}
                      whileHover={{ y: -4 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-12 h-12 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-center
                                 text-slate-400 hover:text-primary hover:border-primary/50 transition-colors duration-300"
                    >
                      <Icon size={22} />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* ===== Form ===== */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-3"
            >
              <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 sm:p-8
                              shadow-2xl shadow-black/40">
                <form onSubmit={sendEmail} ref={form} noValidate className="flex flex-col gap-5">

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm text-slate-300 mb-2">
                        Your Name <span className="text-primary">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        placeholder="What's your name?"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        aria-invalid={nameError}
                        className={`${inputClasses} ${nameError ? 'border-red-500/70 focus:border-red-500 focus:ring-red-500/25' : ''}`}
                      />
                      {nameError && (
                        <p className="mt-1.5 text-xs text-red-400">Please enter your name</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-sm text-slate-300 mb-2">
                        Email / Phone <span className="text-primary">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="text"
                        placeholder="How can I reach you?"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        aria-invalid={emailError}
                        className={`${inputClasses} ${emailError ? 'border-red-500/70 focus:border-red-500 focus:ring-red-500/25' : ''}`}
                      />
                      {emailError && (
                        <p className="mt-1.5 text-xs text-red-400">Please enter your email or phone number</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-sm text-slate-300 mb-2">
                      Message <span className="text-primary">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={6}
                      placeholder="Send me any inquiries or questions"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      aria-invalid={messageError}
                      className={`${inputClasses} resize-none ${messageError ? 'border-red-500/70 focus:border-red-500 focus:ring-red-500/25' : ''}`}
                    />
                    {messageError && (
                      <p className="mt-1.5 text-xs text-red-400">Please enter the message</p>
                    )}
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.985 }}
                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto sm:self-start
                               px-8 py-3.5 rounded-full bg-primary text-white font-medium
                               shadow-lg shadow-primary/30 hover:bg-primary/85 transition-colors duration-300"
                  >
                    Send Message
                    <Send size={18} />
                  </motion.button>
                </form>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
