"use client";

import {
  GitHubLogoIcon,
  LinkedInLogoIcon,
  TwitterLogoIcon,
  InstagramLogoIcon
} from "@radix-ui/react-icons";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="py-20 px-6 border-t border-white/5 bg-transparent"
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-center text-center">

        <h2 className="text-[12vw] sm:text-[10vw] font-bold tracking-tighter uppercase leading-none text-white hover:text-gray-300 transition-colors cursor-pointer hover-target">
          <a 
            href="https://mail.google.com/mail/?view=cm&fs=1&to=vrtdwvd@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Compose email to vrtdwvd@gmail.com"
          >
            Let&apos;s Talk
          </a>
        </h2>

        <div className="w-full mt-20 pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">

          <p className="text-gray-500 text-sm tracking-widest uppercase">
            © {new Date().getFullYear()} Virat Dwivedi
          </p>

          <div className="flex items-center gap-6 text-gray-400">

            <a
              href="https://www.linkedin.com/in/viratdwivedi"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-all duration-300 hover:scale-110"
            >
              <LinkedInLogoIcon width={24} height={24} />
            </a>

            <a
              href="https://github.com/Viratdwvd"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-all duration-300 hover:scale-110"
            >
              <GitHubLogoIcon width={24} height={24} />
            </a>

          </div>
        </div>
      </div>
    </footer>
  );
}