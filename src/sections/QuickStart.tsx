import { useState, useEffect, useRef } from 'react';
import { Copy, Check, Terminal, FileCode, Container, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/i18n/LanguageContext';

export function QuickStart() {
  const [activeTab, setActiveTab] = useState('compose');
  const [clientTab, setClientTab] = useState<'python' | 'typescript' | 'curl'>('python');
  const [copied, setCopied] = useState(false);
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

  const tabs = [
    { id: 'docker', label: t('quickStart.docker'), icon: Container },
    { id: 'compose', label: t('quickStart.compose'), icon: Terminal },
    { id: 'source', label: t('quickStart.source'), icon: FileCode },
  ];

  const codeExamples: Record<string, string> = {
    docker: `docker run -d \\
  --name llm-gateway \\
  -p 8080:8080 \\
  -e DATABASE_URL=postgresql://user:pass@host:5432/gateway \\
  -e REDIS_URL=redis://host:6379 \\
  mylxsw/llm-gateway:latest`,

    compose: `version: '3.8'

services:
  gateway:
    image: mylxsw/llm-gateway:latest
    ports:
      - "8080:8080"
    environment:
      - DATABASE_URL=postgresql://postgres:password@db:5432/gateway
      - REDIS_URL=redis://redis:6379
      - SECRET_KEY=your-secret-key
    depends_on:
      - db
      - redis

  db:
    image: postgres:15-alpine
    environment:
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=password
      - POSTGRES_DB=gateway
    volumes:
      - postgres_data:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    volumes:
      - redis_data:/data

volumes:
  postgres_data:
  redis_data:`,

    source: `# Clone repository
git clone https://github.com/mylxsw/llm-gateway.git
cd llm-gateway

# Start dependencies
docker-compose up -d db redis

# Install backend dependencies
cd backend
pip install -r requirements.txt

# Start backend
uvicorn main:app --host 0.0.0.0 --port 8080

# Install frontend (new terminal)
cd ../frontend
npm install
npm run dev`,
  };

  const clientExamples = {
    python: `from openai import OpenAI

# Just change base_url, keep other code
client = OpenAI(
    api_key="your-gateway-api-key",
    base_url="http://localhost:8080/v1"
)

response = client.chat.completions.create(
    model="gpt-4",
    messages=[{"role": "user", "content": "Hello!"}]
)
print(response.choices[0].message.content)`,

    typescript: `import OpenAI from 'openai';

// Just change baseURL, keep other code
const client = new OpenAI({
  apiKey: 'your-gateway-api-key',
  baseURL: 'http://localhost:8080/v1',
});

const response = await client.chat.completions.create({
  model: 'gpt-4',
  messages: [{ role: 'user', content: 'Hello!' }],
});
console.log(response.choices[0].message.content);`,

    curl: `curl http://localhost:8080/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer your-gateway-api-key" \\
  -d '{
    "model": "gpt-4",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'`,
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(codeExamples[activeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="quickstart"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-black"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="animate-on-scroll opacity-0 text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4">
            {t('quickStart.title')}
          </h2>
          <p className="text-base sm:text-lg text-white/60 mb-4 sm:mb-6 px-4">
            {t('quickStart.subtitle')}
          </p>
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20">
            <span className="text-sm text-blue-400">{t('quickStart.dropIn')}</span>
            <ArrowRight className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-white/60">{t('quickStart.dropInDesc')}</span>
          </div>
        </div>

        {/* Deployment Tabs */}
        <div className="animate-on-scroll opacity-0 delay-100 flex flex-wrap justify-center gap-2 mb-6 sm:mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-blue-500 text-white'
                  : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Deployment Code Block */}
        <div className="animate-on-scroll opacity-0 delay-200 mb-12 sm:mb-16">
          <div className="relative rounded-xl overflow-hidden bg-[#111] border border-white/8">
            {/* Header */}
            <div className="flex items-center justify-between px-3 sm:px-4 py-2 sm:py-3 bg-[#0a0a0a] border-b border-white/8">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500/80" />
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-500/80" />
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-500/80" />
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCopy}
                className="text-white/50 hover:text-white hover:bg-white/5 text-xs sm:text-sm"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                    {t('quickStart.copied')}
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                    {t('quickStart.copy')}
                  </>
                )}
              </Button>
            </div>

            {/* Code content */}
            <div className="p-3 sm:p-4 overflow-x-auto">
              <pre className="text-xs sm:text-sm leading-relaxed">
                <code className="text-white/80 whitespace-pre">
                  {codeExamples[activeTab]}
                </code>
              </pre>
            </div>
          </div>
        </div>

        {/* Client Integration */}
        <div className="animate-on-scroll opacity-0 delay-300">
          <div className="text-center mb-6 sm:mb-8">
            <h3 className="text-lg sm:text-xl font-semibold text-white mb-1 sm:mb-2">
              {t('quickStart.clientIntegration')}
            </h3>
            <p className="text-white/60 text-sm sm:text-base px-4">
              {t('quickStart.clientDesc')}
            </p>
          </div>

          {/* Client Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-4 sm:mb-6">
            {[
              { id: 'python', label: t('quickStart.python') },
              { id: 'typescript', label: t('quickStart.typescript') },
              { id: 'curl', label: t('quickStart.curl') },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setClientTab(tab.id as typeof clientTab)}
                className={`px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  clientTab === tab.id
                    ? 'bg-white/10 text-white'
                    : 'text-white/50 hover:text-white/70'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Client Code */}
          <div className="relative rounded-xl overflow-hidden bg-[#111] border border-white/8 max-w-2xl mx-auto">
            <div className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-3 bg-[#0a0a0a] border-b border-white/8">
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500/80" />
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-500/80" />
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-500/80" />
              <span className="ml-3 sm:ml-4 text-xs text-white/40">client.{clientTab}</span>
            </div>
            <div className="p-3 sm:p-4 overflow-x-auto">
              <pre className="text-xs sm:text-sm leading-relaxed">
                <code className="text-white/80 whitespace-pre">
                  {clientExamples[clientTab]}
                </code>
              </pre>
            </div>
          </div>
        </div>

        {/* Next steps */}
        <div className="animate-on-scroll opacity-0 delay-400 mt-8 sm:mt-12 text-center">
          <p className="text-white/50 mb-3 sm:mb-4 text-sm sm:text-base">{t('quickStart.nextSteps')}</p>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            <a
              href="https://github.com/mylxsw/llm-gateway/blob/main/README.md"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-cyan-400 transition-colors text-sm sm:text-base"
            >
              {t('quickStart.fullDocs')}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
