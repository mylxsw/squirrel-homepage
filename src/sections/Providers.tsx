import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';

const providers = [
  { name: 'OpenAI', icon: 'O' },
  { name: 'Anthropic', icon: 'A' },
  { name: 'Azure', icon: 'Az' },
  { name: 'Google', icon: 'G' },
  { name: 'Cohere', icon: 'C' },
  { name: 'Mistral', icon: 'M' },
  { name: 'Groq', icon: 'Gr' },
  { name: 'Together', icon: 'T' },
  { name: 'Ollama', icon: 'Ol' },
  { name: 'DeepSeek', icon: 'D' },
  { name: 'Moonshot', icon: 'Mo' },
  { name: 'Qwen', icon: 'Q' },
];

export function Providers() {
  const sectionRef = useRef<HTMLDivElement>(null);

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

  return (
    <section
      ref={sectionRef}
      className="relative py-20 bg-black border-y border-white/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="animate-on-scroll opacity-0 text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-4">
            支持主流 LLM 提供商
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto mb-6">
            统一接入 OpenAI、Anthropic、Azure 等主流提供商，一次集成，无限扩展
          </p>
          <a
            href="https://github.com/mylxsw/llm-gateway"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#7d6cff] hover:text-[#a78bfa] transition-colors"
          >
            查看所有支持的提供商
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Providers Grid */}
        <div className="animate-on-scroll opacity-0 delay-100 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {providers.map((provider, index) => (
            <div
              key={provider.name}
              className="group relative flex flex-col items-center justify-center p-6 rounded-xl bg-white/[0.02] border border-white/8 hover:border-[#7d6cff]/30 transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {/* Icon placeholder */}
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#7d6cff]/20 to-[#a78bfa]/20 flex items-center justify-center mb-3 group-hover:from-[#7d6cff]/30 group-hover:to-[#a78bfa]/30 transition-all">
                <span className="text-lg font-bold text-[#7d6cff]">
                  {provider.icon}
                </span>
              </div>
              
              {/* Name */}
              <span className="text-sm text-white/70 group-hover:text-white transition-colors">
                {provider.name}
              </span>

              {/* Glow effect on hover */}
              <div className="absolute inset-0 rounded-xl bg-[#7d6cff]/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="animate-on-scroll opacity-0 delay-200 mt-16 grid grid-cols-3 gap-8 text-center">
          {[
            { value: '12+', label: '提供商' },
            { value: '100+', label: '模型' },
            { value: '1', label: '统一 API' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl sm:text-4xl font-bold text-gradient mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-white/50">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
