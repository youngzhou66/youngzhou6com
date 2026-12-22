'use client';

import { useState } from 'react';
import {
  MAX_TAGS_PER_PLAYER,
  MAX_TAG_LENGTH,
  TAG_PRESETS,
  addTag,
  removeTag,
  tagStyleFor,
  toggleTag,
} from '@/lib/players/tags';
import { XIcon } from '@/components/ui/Icons';

interface TagPickerProps {
  value: string[];
  onChange: (next: string[]) => void;
}

/**
 * 标签选择器：添加玩家时使用。
 * 只负责编辑一份标签数组，不关心它属于谁。
 */
export default function TagPicker({ value, onChange }: TagPickerProps) {
  const [customInput, setCustomInput] = useState('');
  const [hint, setHint] = useState<string | null>(null);

  const isFull = value.length >= MAX_TAGS_PER_PLAYER;

  const handleAddCustom = () => {
    const next = addTag(value, customInput);

    if (next.length === value.length) {
      setHint(
        value.includes(customInput.trim())
          ? '这个标签已经有了'
          : isFull
          ? `每人最多 ${MAX_TAGS_PER_PLAYER} 个标签`
          : '请输入有效的标签'
      );
      return;
    }

    onChange(next);
    setCustomInput('');
    setHint(null);
  };

  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-slate-300">标签（可选）</span>
        <span className="text-[11px] text-slate-400">
          最多 {MAX_TAGS_PER_PLAYER} 个 · 只做识别用，不影响分组算法
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {TAG_PRESETS.map((preset) => {
          const active = value.includes(preset.label);

          return (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                onChange(toggleTag(value, preset.label));
                setHint(null);
              }}
              className={`rounded-full border px-2.5 py-1 text-xs transition-all ${
                active
                  ? `${tagStyleFor(preset.label)} font-semibold`
                  : 'border-slate-400/15 bg-[#0b111b] text-slate-400 hover:border-slate-400/30 hover:text-slate-200'
              }`}
            >
              {active ? '✓ ' : ''}
              {preset.label}
            </button>
          );
        })}
      </div>

      <div className="mt-2.5 flex gap-2">
        <input
          type="text"
          value={customInput}
          onChange={(event) => {
            setCustomInput(event.target.value);
            setHint(null);
          }}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              event.preventDefault();
              handleAddCustom();
            }
          }}
          maxLength={MAX_TAG_LENGTH}
          placeholder="自定义标签，回车添加"
          className="glass-inset min-w-0 flex-1 px-3 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 focus:border-teal-400/60 focus:outline-none"
        />
        <button
          type="button"
          onClick={handleAddCustom}
          disabled={!customInput.trim()}
          className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
            customInput.trim()
              ? 'bg-[#35d0b3] text-[#06211d] hover:bg-[#5eead4]'
              : 'cursor-not-allowed border border-slate-500/20 bg-slate-800/60 text-slate-400'
          }`}
        >
          添加
        </button>
      </div>

      {hint && <p className="mt-1.5 text-xs text-amber-300">{hint}</p>}

      {value.length > 0 && (
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] text-slate-400">已选：</span>
          {value.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => onChange(removeTag(value, tag))}
              title="点击移除"
              className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] transition-opacity hover:opacity-80 ${tagStyleFor(
                tag
              )}`}
            >
              {tag}
              <XIcon size={11} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
