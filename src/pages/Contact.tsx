import { useState, type FormEvent } from "react";
import { ArrowUpRight, Mail } from "lucide-react";

export default function Contact() {
  const [ready, setReady] = useState(false);
  function prepareEmail(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = "Project enquiry: " + data.get("type");
    const body = "Name: " + data.get("name") + "\nEmail: " + data.get("email") + "\nProject type: " + data.get("type") + "\n\n" + data.get("message");
    window.location.href = "mailto:benjieengine@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    setReady(true);
  }
  return <div className="page-shell contact-layout">
    <div className="page-intro"><div className="eyebrow"><span className="status-dot"/> Contact</div>
      <h1>Let’s build.</h1><p>Tell us what you want to create and who it’s for.</p>
      <a className="email-link" href="mailto:benjieengine@gmail.com"><Mail size={19}/> benjieengine@gmail.com</a>
    </div>
    <form className="contact-form" onSubmit={prepareEmail}>
      <label>Your name<input name="name" required maxLength={100} autoComplete="name" placeholder="Full name"/></label>
      <label>Email address<input name="email" type="email" required autoComplete="email" placeholder="you@example.com"/></label>
      <label>Project type<select name="type" defaultValue="Web platform"><option>Web platform</option><option>Mobile app</option><option>AI product</option><option>API or backend</option><option>Other</option></select></label>
      <label>Project details<textarea name="message" required minLength={10} maxLength={4000} rows={5} placeholder="Describe your idea, goals and timeline."/></label>
      <button className="button primary" type="submit">Prepare email <ArrowUpRight size={18}/></button>
      {ready && <p className="form-status" role="status">Your email draft is ready in your mail app. Send it there to complete your enquiry.</p>}
    </form>
  </div>;
}

