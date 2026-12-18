import Link from "next/link";
import Image from "next/image";

const REPO = "https://github.com/vwakesahu/exequatur";
const APP = "https://app.exequatur.xyz";

export default function Footer() {
  return (
    <footer className="flex md:fixed md:bottom-0 md:left-0 md:-z-10 md:min-h-[34rem] w-full items-end bg-neutral-950">
      <div className="w-full px-6 pb-12 pt-12 md:px-10 md:pb-16">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-8 border-b border-white/10 pb-8 md:flex-row md:items-start md:justify-between">
            <div className="max-w-sm">
              <span className="flex items-center gap-2 font-display text-lg font-medium tracking-tight text-white">
                <Image src="/orb.png" alt="" width={26} height={26} />
                exequatur
              </span>
              <p className="mt-4 text-sm leading-relaxed text-white/50">
                A firewall for autonomous payment agents. Scoped delegation, a Venice policy check,
                and an on-chain enforcer no agent can talk its way past.
              </p>
            </div>
            <div className="flex gap-12 sm:gap-16">
              <div>
                <p className="mb-3 text-xs uppercase tracking-wider text-white/40">Project</p>
                <ul className="space-y-2 text-sm text-white/60">
                  <li>
                    <Link href={APP} target="_blank" rel="noreferrer" className="transition-colors hover:text-white">
                      Launch app
                    </Link>
                  </li>
                  <li>
                    <Link href={REPO} target="_blank" rel="noreferrer" className="transition-colors hover:text-white">
                      GitHub
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <p className="pt-6 text-sm leading-relaxed text-white/60">
            Exequatur is a product of WakeUX, a GST-registered sole proprietorship based in India.
            <br />
            &copy; 2026 WakeUX. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
