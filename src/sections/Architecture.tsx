import { useEffect, useRef } from 'react';
import { Check } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

export function Architecture() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.animate-on-scroll');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const architectureFeatures = [
    t('architecture.loadBalancing'),
    t('architecture.cache'),
    t('architecture.logCollection'),
    t('architecture.costOpt'),
    t('architecture.multiTenant'),
    t('architecture.apiKeyMgmt'),
  ];

  const techStack = ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Next.js', 'TypeScript'];

  return (
    <section
      id="architecture"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-black overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 via-transparent to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <div>
            <div className="animate-on-scroll opacity-0">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 sm:mb-6">
                {t('architecture.title')}
              </h2>
              <p className="text-base sm:text-lg text-white/60 mb-6 sm:mb-8 leading-relaxed">
                {t('architecture.description')}
              </p>
            </div>

            {/* Feature list */}
            <div className="animate-on-scroll opacity-0 delay-100 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {architectureFeatures.map((feature, index) => (
                <div
                  key={feature as string}
                  className="flex items-center gap-2 sm:gap-3"
                  style={{ animationDelay: `${(index + 2) * 100}ms` }}
                >
                  <div className="w-4 h-4 sm:w-5 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-blue-400" />
                  </div>
                  <span className="text-white/70 text-sm sm:text-base">{feature}</span>
                </div>
              ))}
            </div>

            {/* Tech stack */}
            <div className="animate-on-scroll opacity-0 delay-200 mt-8 sm:mt-10">
              <p className="text-xs sm:text-sm text-white/40 mb-3 sm:mb-4">{t('architecture.techStack')}</p>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 sm:px-3 py-1 sm:py-1.5 rounded-full bg-white/5 border border-white/10 text-xs sm:text-sm text-white/70"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Architecture Image */}
          <div className="animate-on-scroll opacity-0 delay-300">
            <div className="relative rounded-xl sm:rounded-2xl overflow-hidden border border-white/8 bg-[#0a0a0a]">
              <img
                src="/architecture.jpg"
                alt="Squirrel LLM Gateway Architecture"
                className="w-full h-auto"
              />
              
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
