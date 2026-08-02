export default function Footer() {
  return (
    <footer id="footer" className="relative bg-white px-8 py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-4 gap-16">
        <div>
          <h4 className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
            Navigation
          </h4>
          <div className="flex flex-col gap-3">
            {["Home", "About", "Projects", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                data-cursor
                className="text-sm text-zinc-600 transition-colors hover:text-black"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
            Social
          </h4>
          <div className="flex flex-col gap-3">
            {[
              { label: "Instagram", text: "FOLLOW" },
              { label: "LinkedIn", text: "VIEW" },
              { label: "GitHub", text: "CODE" },
              { label: "LeetCode", text: "SOLVE" },
            ].map((item) => (
              <a
                key={item.label}
                href={
                  item.label === "Instagram"
                    ? "https://www.instagram.com/imsarssss/"
                    : item.label === "LinkedIn"
                    ? "https://www.linkedin.com/in/sara-gorule/"
                    : item.label === "GitHub"
                    ? "https://www.github.com/Saragorule13"
                    : "https://leetcode.com/u/SaraGorule/"
                }
                target="_blank"
                rel="noopener noreferrer"
                data-cursor
                data-cursor-text={item.text}
                className="text-sm text-zinc-600 transition-colors hover:text-black"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
            Contact
          </h4>
          <div className="flex flex-col gap-3">
            <a
              href="mailto:gorulesaravk13@gmail.com"
              data-cursor
              data-cursor-text="MAIL"
              className="text-sm text-zinc-600 transition-colors hover:text-black"
            >
              gorulesaravk13@gmail.com
            </a>
            <a
              href="tel:+918999443918"
              data-cursor
              data-cursor-text="CALL"
              className="text-sm text-zinc-600 transition-colors hover:text-black"
            >
              +91 89994 43918
            </a>
            <a
              href="https://wa.me/918999443918"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor
              data-cursor-text="CHAT"
              className="text-sm text-zinc-600 transition-colors hover:text-black"
            >
              WhatsApp — @imsarsss
            </a>
          </div>
        </div>
        <div>
          <h4 className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
            Based in
          </h4>
          <p className="text-sm leading-relaxed text-zinc-600">
            India
          </p>
        </div>
      </div>
      <div className="mx-auto mt-24 max-w-7xl border-t border-zinc-200 pt-8">
        <p className="text-xs text-zinc-400">
          &copy; {new Date().getFullYear()} Sara Gorule. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
