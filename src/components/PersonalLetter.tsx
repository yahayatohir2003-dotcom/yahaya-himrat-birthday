import { motion } from 'framer-motion';
import { birthdayConfig } from '../config/birthdayConfig';
import { OrchidBloom } from './decorations/BotanicalFlowers';

export function PersonalLetter() {
  const { personalLetter, recipient } = birthdayConfig;
  const companionPhoto = birthdayConfig.photos[1];

  return (
    <section
      id="letter"
      className="relative overflow-hidden py-24 sm:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="editorial-divider mx-auto max-w-4xl" />
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amethyst-700/18 blur-[150px]" />
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75 }}
          className="text-center"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-gold-300">
            {personalLetter.sectionEyebrow}
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-[-0.015em] text-pearl sm:text-5xl lg:text-6xl">
            {personalLetter.sectionTitle}
          </h2>
        </motion.div>

        <div className="mt-16 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Companion Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85 }}
            className="mx-auto w-full max-w-[310px] lg:col-span-4 lg:max-w-none"
          >
            <div className="royal-frame-border relative overflow-hidden rounded-[22px] bg-obsidian-900 shadow-editorial-card">
              <div className="aspect-[3/4] w-full overflow-hidden">
                <img
                  src={companionPhoto.src}
                  alt={companionPhoto.alt}
                  loading="lazy"
                  style={{ objectPosition: companionPhoto.objectPosition }}
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-950/50 via-transparent to-transparent" />
                <div className="pointer-events-none absolute inset-2.5 rounded-[15px] border border-gold-300/22" />
              </div>
            </div>
          </motion.div>

          {/* Bespoke Fine-Stationery Velvet Keepsake Card */}
          <motion.article
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.1 }}
            className="glass-royal royal-frame-border relative overflow-hidden rounded-[26px] p-8 sm:p-12 lg:col-span-8 lg:p-14"
          >
            <OrchidBloom
              size={112}
              className="absolute -right-7 -top-7 opacity-28"
            />
            <OrchidBloom
              size={92}
              flip
              className="absolute -bottom-6 -left-6 opacity-20"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3.5 rounded-[18px] border border-gold-400/16"
            />

            <div className="relative z-10">
              {/* Handwritten Salutation & Monogram Seal */}
              <div className="flex items-center justify-between gap-4 border-b border-gold-400/18 pb-5">
                <p className="font-script text-3xl text-gold-300 sm:text-4xl">
                  {personalLetter.salutation}
                </p>

                <div
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold-300/55 bg-gradient-to-br from-amethyst-800 to-obsidian-950 shadow-gold-glow"
                >
                  <span className="font-display text-sm font-semibold tracking-wider text-gold-200">
                    {recipient.monogram}
                  </span>
                </div>
              </div>

              {/* Letter Paragraphs */}
              <div className="mt-8 space-y-5 text-base font-light leading-[1.95] text-pearl/92 sm:text-[17px]">
                {personalLetter.paragraphs.map((paragraph, index) => (
                  <motion.p
                    key={index}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.65, delay: index * 0.09 }}
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>

              {/* Bold Birthday Blessing & Signature */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.65, delay: 0.24 }}
                className="mt-8 font-display text-2xl font-semibold text-gold-300 sm:text-3xl"
              >
                {personalLetter.highlightClosing}
              </motion.p>

              <div className="mt-7 border-t border-gold-400/16 pt-6">
                <p className="font-script text-3xl text-gold-200 sm:text-4xl">
                  {personalLetter.signature}
                </p>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
