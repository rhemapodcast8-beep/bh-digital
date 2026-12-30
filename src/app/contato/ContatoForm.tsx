'use client';

import { useI18n } from '@/lib/i18n/I18nContext';

export function ContatoForm() {
  const { t } = useI18n();

  return (
    <form className="space-y-4" onSubmit={(event) => event.preventDefault()}>
      <p role="status" className="rounded-xl border border-slate-700 bg-slate-900/70 p-4 text-sm leading-6 text-slate-300">
        {t.contato.formUnavailable}
      </p>
      <fieldset disabled className="space-y-4 opacity-60" aria-disabled="true">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-300">{t.contato.nameLabel}</label>
            <input type="text" className="w-full px-4 py-3 bg-slate-950 border border-slate-700 rounded-xl text-white outline-none" placeholder={t.contato.namePlaceholder} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-300">{t.contato.emailLabel}</label>
            <input type="email" className="w-full px-4 py-3 bg-slate-950 border border-slate-700 rounded-xl text-white outline-none" placeholder={t.contato.emailPlaceholder} />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-300">{t.contato.messageLabel}</label>
          <textarea rows={5} className="w-full px-4 py-3 bg-slate-950 border border-slate-700 rounded-xl text-white outline-none" placeholder={t.contato.messagePlaceholder} />
        </div>
        <button type="submit" className="px-8 py-3 bg-slate-800 text-slate-400 font-bold rounded-xl cursor-not-allowed">
          {t.contato.btnSubmit}
        </button>
      </fieldset>
    </form>
  );
}
