import React, { useState } from 'react';
import Icon from './Icon';
import { PROFILE } from '../data';

/*
  GitHub Pages has no server, so by default the form opens the visitor's
  mail app. Paste a free Formspree endpoint below to receive submissions.
*/
const FORMSPREE = ''; // e.g. 'https://formspree.io/f/abcdwxyz'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [state, setState] = useState('idle'); // idle | sending | sent | error
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (FORMSPREE) {
      setState('sending');
      try {
        const r = await fetch(FORMSPREE, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        });
        if (!r.ok) throw new Error();
        setState('sent');
        setForm({ name: '', email: '', message: '' });
      } catch {
        setState('error');
      }
      return;
    }
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent('Project enquiry from ' + form.name)}&body=${body}`;
    setState('sent');
  };

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <div className="contact">
          <form className="contact__form" onSubmit={submit} data-reveal>
            <div className="sheen" />
            <p className="kicker">Get in touch</p>
            <h2 className="title">Contact<span className="dot">.</span></h2>

            <label htmlFor="c-name">
              <span>Your name</span>
              <input id="c-name" required value={form.name} onChange={set('name')} placeholder="What's your good name?" />
            </label>
            <label htmlFor="c-email">
              <span>Your email</span>
              <input id="c-email" required type="email" value={form.email} onChange={set('email')} placeholder="What's your email address?" />
            </label>
            <label htmlFor="c-msg">
              <span>Your message</span>
              <textarea id="c-msg" required rows="6" value={form.message} onChange={set('message')} placeholder="What would you like to build?" />
            </label>

            <button className="btn btn--primary btn--wide" disabled={state === 'sending'}>
              {state === 'sending' ? 'Sending…' : state === 'sent' ? 'Message ready — thank you' : 'Send message'}
              {state === 'idle' && <Icon name="arrow" size={16} />}
            </button>
            {state === 'error' && <p className="form-note form-note--err">That didn't send. Email me directly at {PROFILE.email}.</p>}
            {!FORMSPREE && state !== 'error' && <p className="form-note">Opens your mail app with the message filled in.</p>}
          </form>

          <div className="contact__side" data-reveal>
            <div className="orbit" aria-hidden="true">
              <div className="orbit__core" />
              <div className="orbit__ring orbit__ring--1"><i /></div>
              <div className="orbit__ring orbit__ring--2"><i /></div>
              <div className="orbit__ring orbit__ring--3"><i /></div>
            </div>

            <div className="contact__links">
              <a href={`mailto:${PROFILE.email}`} className="clink">
                <span className="clink__ico"><Icon name="mail" size={18} /></span>
                <span><small>Email</small>{PROFILE.email}</span>
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="clink">
                <span className="clink__ico"><Icon name="linkedin" size={18} /></span>
                <span><small>LinkedIn</small>shreyansh-dubey</span>
              </a>
              <a href={PROFILE.github} target="_blank" rel="noreferrer" className="clink">
                <span className="clink__ico"><Icon name="github" size={18} /></span>
                <span><small>GitHub</small>@Shreyansh1005</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
