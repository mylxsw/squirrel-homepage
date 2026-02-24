import { useEffect, useRef } from 'react';
import {
  Layers,
  GitBranch,
  Shield,
  BarChart3,
  LayoutDashboard,
  Sparkles,
  TrendingDown,
  Activity,
} from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

export function Features() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
            entry.target.classList.remove('opacity-0');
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

  const features = [
    {
      icon: Layers,
      titleKey: 'features.unifiedAPI',
      subtitleKey: 'features.unifiedAPISub',
      descKey: 'features.unifiedAPIDesc',
    },
    {
      icon: Sparkles,
      titleKey: 'features.responses',
      subtitleKey: 'features.responsesSub',
      descKey: 'features.responsesDesc',
    },
    {
      icon: GitBranch,
      titleKey: 'features.routing',
      subtitleKey: 'features.routingSub',
      descKey: 'features.routingDesc',
    },
    {
      icon: Shield,
      titleKey: 'features.failover',
      subtitleKey: 'features.failoverSub',
      descKey: 'features.failoverDesc',
    },
    {
      icon: Activity,
      titleKey: 'features.observability',
      subtitleKey: 'features.observabilitySub',
      descKey: 'features.observabilityDesc',
    },
    {
      icon: BarChart3,
      titleKey: 'features.analytics',
      subtitleKey: 'features.analyticsSub',
      descKey: 'features.analyticsDesc',
    },
    {
      icon: LayoutDashboard,
      titleKey: 'features.dashboard',
      subtitleKey: 'features.dashboardSub',
      descKey: 'features.dashboardDesc',
    },
    {
      icon: TrendingDown,
      titleKey: 'features.optimization',
      subtitleKey: 'features.optimizationSub',
      descKey: 'features.optimizationDesc',
    },
  ];

  return (
    <section
      id="features"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-black"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="animate-on-scroll opacity-0 text-center mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
            {t('features.title')}
          </h2>
          <p className="text-base sm:text-lg text-white/60 max-w-2xl mx-auto px-4">
            {t('features.subtitle')}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="animate-on-scroll opacity-0 group relative p-5 sm:p-6 rounded-xl bg-[#0a0a0a] border border-white/8 hover:border-blue-500/30 transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${(index + 1) * 100}ms` }}
            >
              {/* Icon */}
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors">
                <feature.icon className="w-5 h-5 sm:w-6 sm:h-6 text-blue-400" />
              </div>

              {/* Title */}
              <h3 className="text-base sm:text-lg font-semibold text-white mb-1">
                {t(feature.titleKey)}
              </h3>

              {/* Subtitle */}
              <p className="text-xs text-blue-400 mb-3 uppercase tracking-wide">
                {t(feature.subtitleKey)}
              </p>

              {/* Description */}
              <p className="text-sm text-white/60 leading-relaxed">
                {t(feature.descKey)}
              </p>

              {/* Hover glow */}
              <div className="absolute inset-0 rounded-xl bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
