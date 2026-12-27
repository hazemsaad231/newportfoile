import { useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { Toaster, toast } from 'react-hot-toast';
import { Mail, Phone, MapPin, Send, Copy, Check, Loader2 } from 'lucide-react';
import { FaGithub, FaLinkedin, FaFacebookSquare, FaWhatsapp } from 'react-icons/fa';
import SectionHeading from '../shared/SectionHeading';

const CONTACT = {
  email: '',
  phone: '+20 106 258 8052',
  whatsapp: 'https://wa.me/201062588052',
  location: '',
};

const SOCIALS = [
  { name: 'GitHub',   icon: FaGithub,         href: 'https://github.com/hazemsaad231' },
  { name: 'LinkedIn', icon: FaLinkedin,       href: 'https://www.linkedin.com/in/hazem-saad-719083282' },
  { name: 'WhatsApp', icon: FaWhatsapp,       href: 'https://wa.me/201062588052' },
  { name: 'Facebook', icon: FaFacebookSquare, href: 'https://www.facebook.com/hazem.mahisin' },
];

const inputClasses = `w-full bg-white/[0.03] border border-white/[0.1] rounded-xl px-4 py-3.5
                      text-white placeholder:text-slate-500 text-sm
                      focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/25 focus:bg-white/[0.05]
                      transition-all duration-300`;

const ContactCard = ({ icon: Icon, label, value, href, copyValue }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(copyValue);
      setCopied(true);
      toast.success(`${label} copied`);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error('Could not copy');
    }
  };

  return (
    <div className="group flex items-center gap-4 glass-panel-hover rounded-2xl p-4">
      <span className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center flex-shrink-0
                       group-hover:bg-primary/20 transition-colors duration-300">
        <Icon size={20} className="text-primary-light" />
      </span>

      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500">{label}</p>
        {href ? (
          <a
            href={href}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel="noopener noreferrer"
            className="text-slate-200 hover:text-primary-light transition-colors text-sm font-medium break-all"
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
          className="p-2 rounded-lg text-slate-400 hover:text-primary-light hover:bg-white/[0.06] transition-colors flex-shrink-0"
        >
          {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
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
  const [sending, setSending] = useState(false);

  const [nameError, setNameError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [messageError, setMessageError] = useState(false);

  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    const isNameEmpty = name.trim() === '';
    const isEmailEmpty = email.trim() === '';
    const isMessageEmpty = message.trim() === '';

    setNameError(isNameEmpty);
    setEmailError(isEmailEmpty);
    setMessageError(isMessageEmpty);

    if (isNameEmpty || isEmailEmpty || isMessageEmpty || !form.current) {
      return;
    }

    setSending(true);
    emailjs
      .sendForm("service_d4zl58r", "template_88st5sc", form.current, "4FaHP8sRoJMBOwwjc")
      .then(() => {
        toast.success("Message sent successfully!");
        setEmail('');
        setMessage('');
        setName('');
      })
      .catch((error) => {
        console.error("Error sending email:", error);
        toast.error("Failed to send message. Please try WhatsApp instead.");
      })
      .finally(() => setSending(false));
  };

  return (
    <>
      <Toaster
        position="bottom-center"
        toastOptions={{
          style: {
            background: '#0c0c16',
            color: '#fff',
            border: '1px solid rgba(255,255,255,0.1)',
            backdropFilter: 'blur(12px)',
          },
        }}
      />

      <section id="contact" className="section">
        <div className="section-container">
          <SectionHeading
            eyebrow="Get in Touch"
            title="Contact Me"
            subtitle="Got a project waiting to be realized? Let's collaborate and build something remarkable."
          />

          <div className="grid lg:grid-cols-5 gap-8">

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-2 flex flex-col gap-4"
            >
              <div className="mb-2">
                <h3 className="font-display text-xl font-bold text-white mb-2">Let&apos;s talk</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Reach out through any of these channels — or send a message with the form and I&apos;ll get back to you promptly.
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

              <div className="mt-4">
                <p className="text-xs font-mono uppercase tracking-widest text-slate-500 mb-3">Find me on</p>
                <div className="flex gap-3">
                  {SOCIALS.map(({ name: socialName, icon: Icon, href }) => (
                    <motion.a
                      key={socialName}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={socialName}
                      whileHover={{ y: -4 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center
                                 text-slate-400 hover:text-white hover:border-primary/50 hover:bg-primary/15
                                 transition-all duration-300"
                    >
                      <Icon size={20} />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-3"
            >
              <div className="relative overflow-hidden glass-panel rounded-3xl p-6 sm:p-8">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent"
                />

                <form onSubmit={sendEmail} ref={form} noValidate className="flex flex-col gap-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-medium text-slate-300 mb-2">
                        Your Name <span className="text-primary-light">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        placeholder="What's your name?"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (nameError) setNameError(false);
                        }}
                        aria-invalid={nameError}
                        className={`${inputClasses} ${nameError ? 'border-rose-500/70 focus:border-rose-500 focus:ring-rose-500/25' : ''}`}
                      />
                      {nameError && (
                        <p className="mt-1.5 text-xs text-rose-400">Please enter your name</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-medium text-slate-300 mb-2">
                        Email / Phone <span className="text-primary-light">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="text"
                        placeholder="How can I reach you?"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (emailError) setEmailError(false);
                        }}
                        aria-invalid={emailError}
                        className={`${inputClasses} ${emailError ? 'border-rose-500/70 focus:border-rose-500 focus:ring-rose-500/25' : ''}`}
                      />
                      {emailError && (
                        <p className="mt-1.5 text-xs text-rose-400">Please enter your email or phone number</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-medium text-slate-300 mb-2">
                      Message <span className="text-primary-light">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={6}
                      placeholder="Tell me about your project, timeline, or question..."
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (messageError) setMessageError(false);
                      }}
                      aria-invalid={messageError}
                      className={`${inputClasses} resize-none ${messageError ? 'border-rose-500/70 focus:border-rose-500 focus:ring-rose-500/25' : ''}`}
                    />
                    {messageError && (
                      <p className="mt-1.5 text-xs text-rose-400">Please enter your message</p>
                    )}
                  </div>

                  <motion.button
                    type="submit"
                    disabled={sending}
                    whileHover={sending ? undefined : { scale: 1.02 }}
                    whileTap={sending ? undefined : { scale: 0.98 }}
                    className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto sm:self-start
                               px-8 py-3.5 rounded-full bg-gradient-to-r from-primary to-purple-600
                               text-white text-sm font-semibold border border-white/15
                               shadow-glow-sm hover:shadow-glow transition-all duration-300
                               disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {sending ? (
                      <>
                        <Loader2 size={17} className="animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send size={16} />
                      </>
                    )}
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
