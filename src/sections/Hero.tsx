import { useEffect, useRef } from 'react';
import { ArrowRight, Zap, Shield, Code2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/i18n/LanguageContext';

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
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

    const elements = heroRef.current?.querySelectorAll('.animate-on-scroll');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-black">
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-grid opacity-50" />
        
        {/* Blue glow */}
        <div className="absolute inset-0">
          <img
            src="/hero-glow.jpg"
            alt=""
            className="w-full h-full object-cover opacity-40"
          />
        </div>
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="animate-on-scroll opacity-0 mb-6">
          <a
            href="https://github.com/mylxsw/llm-gateway"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:border-blue-500/50 transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm text-white/70">
              {t('hero.badge')}
            </span>
            <ArrowRight className="w-4 h-4 text-white/50" />
          </a>
        </div>

        {/* Tagline */}
        <div className="animate-on-scroll opacity-0 delay-100 mb-6">
          <p className="text-lg sm:text-xl text-blue-400 font-medium tracking-wide">
            {t('hero.tagline')}
          </p>
        </div>

        {/* Main Title */}
        <h1 className="animate-on-scroll opacity-0 delay-200 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
          {t('hero.title')}
        </h1>

        {/* Subtitle */}
        <p className="animate-on-scroll opacity-0 delay-300 text-base sm:text-lg text-white/70 max-w-3xl mx-auto mb-8 leading-relaxed">
          {t('hero.subtitle')}
        </p>

        {/* Feature tags */}
        <div className="animate-on-scroll opacity-0 delay-400 flex flex-wrap justify-center gap-3 mb-10">
          {[
            { icon: Zap, text: t('hero.dropIn') },
            { icon: Code2, text: t('hero.protocol') },
            { icon: Shield, text: t('hero.production') },
          ].map((tag) => (
            <span
              key={tag.text as string}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-white/70"
            >
              <tag.icon className="w-4 h-4 text-blue-400" />
              {tag.text}
            </span>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="animate-on-scroll opacity-0 delay-500 flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Button
            asChild
            size="lg"
            className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-6 text-base font-medium w-full sm:w-auto"
          >
            <a
              href="https://github.com/mylxsw/llm-gateway"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2"
            >
              {t('hero.quickStart')}
              <ArrowRight className="w-5 h-5" />
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-white/20 hover:bg-white/5 text-white px-8 py-6 text-base w-full sm:w-auto"
          >
            <a
              href="https://github.com/mylxsw/llm-gateway/blob/main/README.md"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('hero.viewDocs')}
            </a>
          </Button>
        </div>

        {/* Code Example */}
        <div className="animate-on-scroll opacity-0 delay-500 max-w-2xl mx-auto">
          <div className="relative rounded-xl overflow-hidden bg-[#111] border border-white/8">
            {/* Window controls */}
            <div className="flex items-center gap-2 px-4 py-3 bg-[#0a0a0a] border-b border-white/8">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-4 text-xs text-white/40">example.py</span>
            </div>
            
            {/* Code content */}
            <div className="p-4 text-left overflow-x-auto">
              <pre className="text-xs sm:text-sm leading-relaxed">
                <code>
                  <span className="text-blue-400">from</span>{' '}
                  <span className="text-white">openai</span>{' '}
                  <span className="text-blue-400">import</span>{' '}
                  <span className="text-white">OpenAI</span>
                  {'\n'}
                  {'\n'}
                  <span className="text-white">client</span>{' '}
                  <span className="text-blue-400">=</span>{' '}
                  <span className="text-white">OpenAI</span>
                  <span className="text-white/70">(</span>
                  {'\n'}
                  {'    '}
                  <span className="text-cyan-400">api_key</span>
                  <span className="text-blue-400">=</span>
                  <span className="text-green-400">&quot;your-api-key&quot;</span>
                  <span className="text-white/70">,</span>
                  {'\n'}
                  {'    '}
                  <span className="text-cyan-400">base_url</span>
                  <span className="text-blue-400">=</span>
                  <span className="text-green-400">&quot;http://localhost:8080/v1&quot;</span>
                  {'\n'}
                  <span className="text-white/70">)</span>
                  {'\n'}
                  {'\n'}
                  <span className="text-white">response</span>{' '}
                  <span className="text-blue-400">=</span>{' '}
                  <span className="text-white">client</span>
                  <span className="text-white/70">.</span>
                  <span className="text-white">chat</span>
                  <span className="text-white/70">.</span>
                  <span className="text-white">completions</span>
                  <span className="text-white/70">.</span>
                  <span className="text-white">create</span>
                  <span className="text-white/70">(</span>
                  {'\n'}
                  {'    '}
                  <span className="text-cyan-400">model</span>
                  <span className="text-blue-400">=</span>
                  <span className="text-green-400">&quot;gpt-4&quot;</span>
                  <span className="text-white/70">,</span>
                  {'\n'}
                  {'    '}
                  <span className="text-cyan-400">messages</span>
                  <span className="text-blue-400">=</span>
                  <span className="text-white/70">[{'{'}</span>
                  <span className="text-green-400">&quot;role&quot;</span>
                  <span className="text-white/70">:</span>{' '}
                  <span className="text-green-400">&quot;user&quot;</span>
                  <span className="text-white/70">,</span>{' '}
                  <span className="text-green-400">&quot;content&quot;</span>
                  <span className="text-white/70">:</span>{' '}
                  <span className="text-green-400">&quot;Hello!&quot;</span>
                  <span className="text-white/70">{'}'}]</span>
                  {'\n'}
                  <span className="text-white/70">)</span>
                </code>
              </pre>
            </div>
          </div>
          <p className="mt-3 text-sm text-white/40">
            {t('hero.codeNote')}
          </p>
        </div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />
    </section>
  );
}
