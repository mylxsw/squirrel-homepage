import { useLanguage } from '@/i18n/LanguageContext';
import { Globe } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-white/70 hover:text-white hover:bg-white/5 transition-colors">
        <Globe className="w-4 h-4" />
        <span className="hidden sm:inline">{t(`language.${language}`) as string}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="bg-[#111] border-white/10">
        <DropdownMenuItem
          onClick={() => setLanguage('en')}
          className={`text-white/70 hover:text-white hover:bg-white/5 cursor-pointer ${
            language === 'en' ? 'bg-white/10 text-white' : ''
          }`}
        >
          {t('language.en') as string}
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => setLanguage('zh')}
          className={`text-white/70 hover:text-white hover:bg-white/5 cursor-pointer ${
            language === 'zh' ? 'bg-white/10 text-white' : ''
          }`}
        >
          {t('language.zh') as string}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
