import Reveal from "./Reveal";
import ContactForm from "./ContactForm";

export default function Contact() {
  return (
    <section id="contact" className="py-[clamp(2.5rem,6vw,4.5rem)]">
      <Reveal>
        <div className="min-w-0 rounded-[20px] border-2 border-ink bg-surface p-5 shadow-[5px_5px_0_var(--a)] sm:p-7 sm:shadow-[8px_8px_0_var(--a)] lg:p-12">
          <h2 className="font-head text-[clamp(1.8rem,4vw,3.25rem)] font-extrabold leading-[1.1] tracking-[-0.03em]">Get in touch</h2>
          <p className="mt-3 max-w-[34rem] text-sm leading-7 text-muted sm:text-base">I’d love to hear from you! If you have any questions, comments or feedback, please use the form below.</p>
          <ContactForm />
        </div>
      </Reveal>
    </section>
  );
}
