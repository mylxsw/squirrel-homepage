import { Github, ExternalLink } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

export function Footer() {
  const { t } = useLanguage();

  const footerLinks = {
    product: [
      { label: t('nav.features'), href: '#features' },
      { label: t('nav.architecture'), href: '#architecture' },
      { label: t('nav.quickStart'), href: '#quickstart' },
    ],
    resources: [
      { label: t('footer.documentation'), href: 'https://github.com/mylxsw/llm-gateway/blob/main/README.md' },
      { label: t('footer.apiReference'), href: 'https://github.com/mylxsw/llm-gateway' },
      { label: t('footer.changelog'), href: 'https://github.com/mylxsw/llm-gateway/commits/main' },
    ],
    community: [
      { label: 'GitHub', href: 'https://github.com/mylxsw/llm-gateway' },
      { label: t('footer.issues'), href: 'https://github.com/mylxsw/llm-gateway/issues' },
      { label: t('footer.pullRequests'), href: 'https://github.com/mylxsw/llm-gateway/pulls' },
    ],
  };

  return (
    <footer className="relative bg-black border-t border-white/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <a href="/" className="flex items-center gap-2 mb-3 sm:mb-4">
              <img
                src="/squirrel-logo.png"
                alt="Squirrel LLM Gateway"
                className="w-6 h-6 sm:w-8 sm:h-8"
              />
              <span className="font-semibold text-white text-sm sm:text-base">Squirrel</span>
            </a>
            <p className="text-xs sm:text-sm text-white/50 mb-3 sm:mb-4">
              {t('footer.description')}
            </p>
            <a
              href="https://github.com/mylxsw/llm-gateway"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs sm:text-sm text-white/50 hover:text-blue-400 transition-colors"
            >
              <Github className="w-3 h-3 sm:w-4 sm:h-4" />
              github.com/mylxsw/llm-gateway
            </a>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-xs sm:text-sm font-semibold text-white mb-3 sm:mb-4">{t('footer.product')}</h3>
            <ul className="space-y-2 sm:space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.label as string}>
                  <a
                    href={link.href}
                    className="text-xs sm:text-sm text-white/50 hover:text-blue-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-xs sm:text-sm font-semibold text-white mb-3 sm:mb-4">{t('footer.resources')}</h3>
            <ul className="space-y-2 sm:space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label as string}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs sm:text-sm text-white/50 hover:text-blue-400 transition-colors"
                  >
                    {link.label}
                    <ExternalLink className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="text-xs sm:text-sm font-semibold text-white mb-3 sm:mb-4">{t('footer.community')}</h3>
            <ul className="space-y-2 sm:space-y-3">
              {footerLinks.community.map((link) => (
                <li key={link.label as string}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs sm:text-sm text-white/50 hover:text-blue-400 transition-colors"
                  >
                    {link.label}
                    <ExternalLink className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <p className="text-xs sm:text-sm text-white/40 text-center sm:text-left">
            © {new Date().getFullYear()} Squirrel LLM Gateway. {t('footer.license')}.
          </p>
          <p className="text-xs sm:text-sm text-white/40">
            {t('footer.madeWith')}{' '}
            <a
              href="https://github.com/mylxsw"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-cyan-400 transition-colors"
            >
              @mylxsw
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
