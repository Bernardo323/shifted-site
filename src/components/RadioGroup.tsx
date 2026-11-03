'use client';

import { useLayoutEffect, useRef, type KeyboardEvent, type ReactNode } from 'react';

type Option = { value: string; label: string };

type RadioGroupProps<T extends Option> = {
  options: T[];
  value: string;
  onChange: (value: string) => void;
  labelledBy: string;
  className?: string;
  optionClassName?: string;
  renderOption?: (option: T, checked: boolean) => ReactNode;
};

const NEXT = ['ArrowRight', 'ArrowDown'];
const PREVIOUS = ['ArrowLeft', 'ArrowUp'];

// Grupo de opções (padrão radiogroup da WAI-ARIA): Tab entra na opção escolhida,
// as setas, Home e End mudam a escolha. O nome de cada opção é o seu label.
export function RadioGroup<T extends Option>({ options, value, onChange, labelledBy, className = '', optionClassName = '', renderOption }: RadioGroupProps<T>) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const groupRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLSpanElement>(null);
  const segmented = className.split(' ').includes('segmented');
  const checkedIndex = options.findIndex((option) => option.value === value);

  // Nos grupos em pílula, um polegar desliza para a opção escolhida (acompanha a largura quando as fontes carregam)
  useLayoutEffect(() => {
    const group = groupRef.current;
    const thumb = thumbRef.current;
    const button = refs.current[checkedIndex];
    if (!segmented || !group || !thumb || !button) return;
    const place = () => {
      thumb.style.translate = `${button.offsetLeft}px`;
      thumb.style.width = `${button.offsetWidth}px`;
      if (!group.dataset.ready) {
        void thumb.offsetWidth; // a primeira posição não anima
        group.dataset.ready = '';
      }
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(button);
    return () => observer.disconnect();
  }, [segmented, checkedIndex]);

  const onKeyDown = (event: KeyboardEvent, index: number) => {
    let next = -1;
    if (NEXT.includes(event.key)) next = (index + 1) % options.length;
    else if (PREVIOUS.includes(event.key)) next = (index - 1 + options.length) % options.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = options.length - 1;
    if (next < 0) return;
    event.preventDefault();
    onChange(options[next].value);
    refs.current[next]?.focus();
  };

  return (
    <div ref={groupRef} role="radiogroup" aria-labelledby={labelledBy} className={className}>
      {segmented && <span ref={thumbRef} aria-hidden="true" className="segmented-thumb" />}
      {options.map((option, index) => {
        const checked = index === checkedIndex;
        return (
          <button key={option.value} ref={(el) => { refs.current[index] = el; }} type="button" role="radio"
            aria-checked={checked} aria-label={renderOption ? option.label : undefined} tabIndex={checked ? 0 : -1}
            onClick={() => onChange(option.value)} onKeyDown={(event) => onKeyDown(event, index)} className={optionClassName}>
            {renderOption ? renderOption(option, checked) : option.label}
          </button>
        );
      })}
    </div>
  );
}
