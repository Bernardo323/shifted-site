'use client';

import { useId, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Icon } from './Icon';

export type AccordionItem = { id: string; question: string; answer: ReactNode };

// Acordeão (padrão WAI-ARIA): cada pergunta é um botão dentro de um H3, com aria-expanded e um painel associado.
// Tab passa de pergunta em pergunta, Enter ou Espaço abrem e fecham, as setas, Home e End saltam entre perguntas.
export function Accordion({ items }: { items: AccordionItem[] }) {
  const [open, setOpen] = useState<string[]>([]);
  const base = useId();

  const toggle = (id: string) => setOpen((list) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id]));

  function onKeyDown(event: KeyboardEvent<HTMLUListElement>) {
    const triggers = [...event.currentTarget.querySelectorAll<HTMLButtonElement>('[data-accordion-trigger]')];
    const index = triggers.indexOf(document.activeElement as HTMLButtonElement);
    if (index < 0) return;
    const next = { ArrowDown: index + 1, ArrowUp: index - 1, Home: 0, End: triggers.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    triggers[(next + triggers.length) % triggers.length].focus();
  }

  return (
    <ul className="grid gap-3" onKeyDown={onKeyDown}>
      {items.map((item) => {
        const expanded = open.includes(item.id);
        const buttonId = `${base}-${item.id}`;
        const panelId = `${buttonId}-resposta`;
        return (
          <li key={item.id} className="card">
            <h3 className="t-h3">
              <button id={buttonId} type="button" data-accordion-trigger aria-expanded={expanded} aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className="flex w-full items-center justify-between gap-4 rounded-3xl p-5 text-left font-bold md:px-8 md:py-6">
                <span>{item.question}</span>
                <span aria-hidden="true" className={`grid size-10 shrink-0 place-items-center rounded-full bg-surface-2 text-accent-ink transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}>
                  <Icon name="chevron" className="size-5" />
                </span>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!expanded}
              className="accordion-panel max-w-[68ch] px-5 pb-6 pt-2 text-muted md:px-8 md:pb-8">
              {item.answer}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
