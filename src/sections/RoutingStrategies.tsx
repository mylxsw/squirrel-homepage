import { useEffect, useRef, useState } from 'react';
import { RefreshCw, TrendingDown, ListOrdered, ChevronRight } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

export function RoutingStrategies() {
  const [activeStrategy, setActiveStrategy] = useState('roundrobin');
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

  const strategies = [
    {
      id: 'roundrobin',
      icon: RefreshCw,
      title: t('routingStrategies.roundRobin'),
      subtitle: t('routingStrategies.roundRobinSub'),
      description: t('routingStrategies.roundRobinDesc'),
      benefits: [
        t('routingStrategies.roundRobinBenefit1'),
        t('routingStrategies.roundRobinBenefit2'),
        t('routingStrategies.roundRobinBenefit3'),
        t('routingStrategies.roundRobinBenefit4'),
      ],
      color: 'from-blue-500/20 to-cyan-500/20',
      borderColor: 'border-blue-500/30',
      iconColor: 'text-blue-400',
    },
    {
      id: 'cost',
      icon: TrendingDown,
      title: t('routingStrategies.cost'),
      subtitle: t('routingStrategies.costSub'),
      description: t('routingStrategies.costDesc'),
      benefits: [
        t('routingStrategies.costBenefit1'),
        t('routingStrategies.costBenefit2'),
        t('routingStrategies.costBenefit3'),
        t('routingStrategies.costBenefit4'),
      ],
      color: 'from-cyan-500/20 to-teal-500/20',
      borderColor: 'border-cyan-500/30',
      iconColor: 'text-cyan-400',
    },
    {
      id: 'priority',
      icon: ListOrdered,
      title: t('routingStrategies.priority'),
      subtitle: t('routingStrategies.prioritySub'),
      description: t('routingStrategies.priorityDesc'),
      benefits: [
        t('routingStrategies.priorityBenefit1'),
        t('routingStrategies.priorityBenefit2'),
        t('routingStrategies.priorityBenefit3'),
        t('routingStrategies.priorityBenefit4'),
      ],
      color: 'from-indigo-500/20 to-blue-500/20',
      borderColor: 'border-indigo-500/30',
      iconColor: 'text-indigo-400',
    },
  ];

  const currentStrategy = strategies.find((s) => s.id === activeStrategy)!;

  return (
    <section
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-black overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 via-transparent to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="animate-on-scroll opacity-0 text-center mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
            {t('routingStrategies.title')}
          </h2>
          <p className="text-base sm:text-lg text-white/60 max-w-2xl mx-auto px-4">
            {t('routingStrategies.subtitle')}
          </p>
        </div>

        {/* Strategy Tabs */}
        <div className="animate-on-scroll opacity-0 delay-100 flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {strategies.map((strategy) => (
            <button
              key={strategy.id}
              onClick={() => setActiveStrategy(strategy.id)}
              className={`flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-3 sm:py-4 rounded-xl border transition-all duration-300 ${
                activeStrategy === strategy.id
                  ? `bg-gradient-to-r ${strategy.color} ${strategy.borderColor} border-2`
                  : 'bg-white/5 border-white/10 hover:border-white/20'
              }`}
            >
              <strategy.icon className={`w-4 h-4 sm:w-5 sm:h-5 ${strategy.iconColor}`} />
              <div className="text-left">
                <p className="text-white font-medium text-sm sm:text-base">{strategy.title}</p>
                <p className="text-xs text-white/50 hidden sm:block">{strategy.subtitle}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Active Strategy Detail */}
        <div className="animate-on-scroll opacity-0 delay-200">
          <div
            className={`relative rounded-2xl border bg-gradient-to-br ${currentStrategy.color} p-6 sm:p-8 md:p-12`}
          >
            {/* Border */}
            <div className={`absolute inset-0 rounded-2xl border ${currentStrategy.borderColor}`} />

            <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center">
              {/* Left: Description */}
              <div>
                <div className="flex items-center gap-3 mb-4 sm:mb-6">
                  <div className={`w-10 h-10 sm:w-12 rounded-xl bg-black/30 flex items-center justify-center`}>
                    <currentStrategy.icon className={`w-5 h-5 sm:w-6 ${currentStrategy.iconColor}`} />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">
                      {currentStrategy.title}
                    </h3>
                    <p className="text-white/60 text-sm sm:text-base">{currentStrategy.subtitle}</p>
                  </div>
                </div>

                <p className="text-base sm:text-lg text-white/80 mb-6 sm:mb-8 leading-relaxed">
                  {currentStrategy.description}
                </p>

                <div className="flex flex-wrap gap-2 sm:gap-3">
                  <span className="px-2 sm:px-3 py-1 sm:py-1.5 rounded-full bg-black/30 text-xs sm:text-sm text-white/70">
                    {t('routingStrategies.oneClick')}
                  </span>
                  <span className="px-2 sm:px-3 py-1 sm:py-1.5 rounded-full bg-black/30 text-xs sm:text-sm text-white/70">
                    {t('routingStrategies.zeroCode')}
                  </span>
                  <span className="px-2 sm:px-3 py-1 sm:py-1.5 rounded-full bg-black/30 text-xs sm:text-sm text-white/70">
                    {t('routingStrategies.realtime')}
                  </span>
                </div>
              </div>

              {/* Right: Benefits */}
              <div className="bg-black/40 rounded-xl p-4 sm:p-6">
                <h4 className="text-xs sm:text-sm font-semibold text-white/60 uppercase tracking-wide mb-3 sm:mb-4">
                  Core Capabilities
                </h4>
                <ul className="space-y-2 sm:space-y-3">
                  {currentStrategy.benefits.map((benefit, index) => (
                    <li
                      key={index}
                      className="flex items-center gap-2 sm:gap-3 text-white/80 text-sm sm:text-base"
                    >
                      <ChevronRight className={`w-4 h-4 ${currentStrategy.iconColor} flex-shrink-0`} />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Note */}
        <div className="animate-on-scroll opacity-0 delay-300 mt-8 sm:mt-12 text-center px-4">
          <p className="text-white/50 text-sm sm:text-base">
            {t('routingStrategies.note')}
          </p>
        </div>
      </div>
    </section>
  );
}
