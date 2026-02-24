import { useEffect, useRef } from 'react';
import { Search, Eye, Terminal, Lightbulb, Check } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

export function APIDebugging() {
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

  const debugFeatures = [
    {
      icon: Eye,
      title: t('apiDebugging.capture'),
      description: t('apiDebugging.captureDesc'),
    },
    {
      icon: Terminal,
      title: t('apiDebugging.logs'),
      description: t('apiDebugging.logsDesc'),
    },
    {
      icon: Lightbulb,
      title: t('apiDebugging.prompt'),
      description: t('apiDebugging.promptDesc'),
    },
    {
      icon: Search,
      title: t('apiDebugging.search'),
      description: t('apiDebugging.searchDesc'),
    },
  ];

  const logFields = [
    'Request Time',
    'Model',
    'Provider',
    'Token Usage',
    'First Byte Latency',
    'Total Time',
    'Request Content',
    'Response Content',
    'Error Info',
  ];

  return (
    <section
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-black overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <div>
            <div className="animate-on-scroll opacity-0">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
                <Eye className="w-4 h-4 text-blue-400" />
                <span className="text-sm text-blue-400">{t('apiDebugging.badge')}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 sm:mb-6">
                {t('apiDebugging.title')}
              </h2>
              <p className="text-base sm:text-lg text-white/60 mb-6 sm:mb-8 leading-relaxed">
                {t('apiDebugging.description')}
              </p>
            </div>

            {/* Debug Features */}
            <div className="animate-on-scroll opacity-0 delay-100 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {debugFeatures.map((feature, index) => (
                <div
                  key={feature.title as string}
                  className="group p-3 sm:p-4 rounded-xl bg-[#0a0a0a] border border-white/8 hover:border-blue-500/30 transition-all duration-300"
                  style={{ animationDelay: `${(index + 2) * 100}ms` }}
                >
                  <div className="w-8 h-8 sm:w-10 rounded-lg bg-blue-500/10 flex items-center justify-center mb-2 sm:mb-3 group-hover:bg-blue-500/20 transition-colors">
                    <feature.icon className="w-4 h-4 sm:w-5 text-blue-400" />
                  </div>
                  <h3 className="text-sm font-semibold text-white mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-xs text-white/50">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Log Preview */}
          <div className="animate-on-scroll opacity-0 delay-200">
            <div className="relative rounded-xl overflow-hidden bg-[#111] border border-white/8">
              {/* Header */}
              <div className="flex items-center justify-between px-3 sm:px-4 py-2 sm:py-3 bg-[#0a0a0a] border-b border-white/8">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500/80" />
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-500/80" />
                </div>
                <span className="text-xs text-white/40">{t('apiDebugging.logExplorer')}</span>
              </div>

              {/* Log Content */}
              <div className="p-3 sm:p-4">
                {/* Log Entry */}
                <div className="mb-3 sm:mb-4 p-2 sm:p-3 rounded-lg bg-white/5 border border-white/8">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-green-500">200 OK</span>
                    <span className="text-xs text-white/40">2024-01-15 14:32:18</span>
                  </div>
                  <div className="space-y-1 text-xs">
                    <div className="flex">
                      <span className="text-white/40 w-20 sm:w-24">Model:</span>
                      <span className="text-blue-400">gpt-4</span>
                    </div>
                    <div className="flex">
                      <span className="text-white/40 w-20 sm:w-24">Provider:</span>
                      <span className="text-white/70">OpenAI</span>
                    </div>
                    <div className="flex">
                      <span className="text-white/40 w-20 sm:w-24">Tokens:</span>
                      <span className="text-white/70">1,234 / 567</span>
                    </div>
                    <div className="flex">
                      <span className="text-white/40 w-20 sm:w-24">Latency:</span>
                      <span className="text-white/70">245ms / 1.2s</span>
                    </div>
                  </div>
                </div>

                {/* Request Preview */}
                <div className="mb-3 sm:mb-4">
                  <p className="text-xs text-white/40 mb-1 sm:mb-2">Request</p>
                  <pre className="text-xs text-white/60 bg-black/30 p-2 rounded overflow-x-auto">
                    <code>
                      {`{\n  "model": "gpt-4",\n  "messages": [\n    {\"role\": \"user\", \"content\": \"Explain...\"}\n  ]\n}`}
                    </code>
                  </pre>
                </div>

                {/* Response Preview */}
                <div>
                  <p className="text-xs text-white/40 mb-1 sm:mb-2">Response</p>
                  <pre className="text-xs text-white/60 bg-black/30 p-2 rounded overflow-x-auto">
                    <code>
                      {`{\n  "choices": [{\n    "message": {\n      "content": "Quantum..."\n    }\n  }]\n}`}
                    </code>
                  </pre>
                </div>
              </div>
            </div>

            {/* Log Fields */}
            <div className="mt-3 sm:mt-4">
              <p className="text-xs text-white/40 mb-2 sm:mb-3">{t('apiDebugging.fields')}</p>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {logFields.map((field) => (
                  <span
                    key={field}
                    className="inline-flex items-center gap-1 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white/60"
                  >
                    <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-green-500" />
                    {field}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
