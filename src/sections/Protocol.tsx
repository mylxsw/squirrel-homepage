import { useEffect, useRef } from 'react';
import { ArrowRightLeft, MessageSquare, MessagesSquare, Brain } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

export function Protocol() {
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

  const protocols = [
    {
      icon: MessageSquare,
      name: t('protocol.openaiChat'),
      endpoint: '/v1/chat/completions',
      description: t('protocol.openaiChatDesc'),
    },
    {
      icon: MessagesSquare,
      name: t('protocol.openaiResponses'),
      endpoint: '/v1/responses',
      description: t('protocol.openaiResponsesDesc'),
    },
    {
      icon: Brain,
      name: t('protocol.anthropic'),
      endpoint: '/v1/messages',
      description: t('protocol.anthropicDesc'),
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-black overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="animate-on-scroll opacity-0 text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
            <ArrowRightLeft className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-blue-400">{t('protocol.badge')}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
            {t('protocol.title')}
          </h2>
          <p className="text-base sm:text-lg text-white/60 max-w-2xl mx-auto px-4">
            {t('protocol.description')}
          </p>
        </div>

        {/* Protocol Cards */}
        <div className="animate-on-scroll opacity-0 delay-100 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-12">
          {protocols.map((protocol, index) => (
            <div
              key={protocol.name as string}
              className="group relative p-5 sm:p-6 rounded-xl bg-[#0a0a0a] border border-white/8 hover:border-blue-500/30 transition-all duration-300"
              style={{ animationDelay: `${(index + 1) * 100}ms` }}
            >
              {/* Icon */}
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors">
                <protocol.icon className="w-5 h-5 sm:w-6 sm:h-6 text-blue-400" />
              </div>

              {/* Name */}
              <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">
                {protocol.name}
              </h3>

              {/* Endpoint */}
              <code className="block text-xs sm:text-sm text-blue-400 mb-3 bg-blue-500/10 px-2 py-1 rounded overflow-x-auto">
                {protocol.endpoint}
              </code>

              {/* Description */}
              <p className="text-white/60 text-sm">
                {protocol.description}
              </p>
            </div>
          ))}
        </div>

        {/* Conversion Flow */}
        <div className="animate-on-scroll opacity-0 delay-200">
          <div className="relative rounded-xl bg-[#0a0a0a] border border-white/8 p-6 sm:p-8">
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8">
              {/* Your App */}
              <div className="text-center">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-3">
                  <span className="text-xl sm:text-2xl">🚀</span>
                </div>
                <p className="text-white font-medium text-sm sm:text-base">{t('protocol.yourApp')}</p>
                <p className="text-xs sm:text-sm text-white/40">{t('protocol.anySDK')}</p>
              </div>

              {/* Arrow */}
              <div className="flex items-center gap-2 text-blue-400 rotate-90 md:rotate-0">
                <div className="w-6 sm:w-8 h-px bg-blue-400" />
                <ArrowRightLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                <div className="w-6 sm:w-8 h-px bg-blue-400" />
              </div>

              {/* Squirrel Gateway */}
              <div className="text-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center mx-auto mb-3">
                  <img
                    src="/squirrel-logo.png"
                    alt="Squirrel"
                    className="w-10 h-10 sm:w-12 sm:h-12"
                  />
                </div>
                <p className="text-white font-medium text-sm sm:text-base">{t('protocol.gateway')}</p>
                <p className="text-xs sm:text-sm text-blue-400">{t('protocol.autoConvert')}</p>
              </div>

              {/* Arrow */}
              <div className="flex items-center gap-2 text-blue-400 rotate-90 md:rotate-0">
                <div className="w-6 sm:w-8 h-px bg-blue-400" />
                <ArrowRightLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                <div className="w-6 sm:w-8 h-px bg-blue-400" />
              </div>

              {/* Providers */}
              <div className="text-center">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-3">
                  <span className="text-xl sm:text-2xl">🌐</span>
                </div>
                <p className="text-white font-medium text-sm sm:text-base">{t('protocol.providers')}</p>
                <p className="text-xs sm:text-sm text-white/40">{t('protocol.providersList')}</p>
              </div>
            </div>

            {/* Bottom note */}
            <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-white/8 text-center">
              <p className="text-white/60 text-sm sm:text-base px-4">
                {t('protocol.flowNote')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
