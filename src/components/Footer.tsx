import CallSvg from './Call_svg';
import Location_svg from './Location_svg';
import Mail_svg from './Mail_svg';

export default function Footer() {
  return (
    <footer className="w-full p-3 flex flex-col justify-center items-center rounded-t-xl bg-(--footer-bg) text-(--footer-text)">
      <section className="">
        <h1 className="text-center text-2xl">Contact Us</h1>
        <div className="flex gap-x-3 items-center my-2">
          <div className="w-10 h-10 grid place-items-center rounded-full bg-orange-400">
            <CallSvg />
          </div>
          <span className="">+61 (0) 431 326 377</span>
        </div>
        <div className="flex gap-x-3 items-center mb-2">
          <Location_svg />
          <span className="">265-267 Oxford St, Darlinghurst, NSW 2010</span>
        </div>
        <div className="flex gap-x-3 items-center mb-2">
          <div className="w-10 h-10 grid place-items-center rounded-full bg-orange-400">
            <Mail_svg />
          </div>
          <span className="font-semibold">sanzdeep@gmail.com</span>
        </div>
      </section>
      <section className="accordion mt-4">
        <details>
          <summary className="text-center text-2xl mb-2 underline hover:cursor-pointer">
            Click to find us on the map
          </summary>

          {/* Map container */}
          <div
            className={`
          relative overflow-hidden rounded-xl
          transition-all duration-500 ease-in-out
          w-full h-64
        `}
          >
            {/* Google Map */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1656.1553066230479!2d151.21774150288846!3d-33.8816533697363!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b12ae1a7e1acca7%3A0xb5c85aba227b8237!2s265-267%20Oxford%20St%2C%20Darlinghurst%20NSW%202010!5e0!3m2!1sen!2sau!4v1798699051302!5m2!1sen!2sau"
              width="600"
              height="450"
              className="border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            ></iframe>
            <iframe
              title="Our location on Google Maps"
              src="https://maps.google.com/maps?q=Sydney%20Opera%20House&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              allowFullScreen
            />
          </div>
        </details>
      </section>
    </footer>
  );
}
