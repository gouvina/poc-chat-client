"use client"

import { useTranslations } from "next-intl";

type RenameModalProps = {
  title: string
  name: string
  onChangeName: (name: string) => void
  onSave: () => void
  onCancel: () => void
}

export function RenameModal({
  title,
  name,
  onChangeName,
  onSave,
  onCancel
}: RenameModalProps) {
  const t = useTranslations('Common.Rename')

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-overlay p-4 backdrop-blur-sm"
      role="presentation"
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="rename-modal-title"
        className="w-full max-w-sm rounded-lg border border-border bg-bg-secondary p-4 shadow-xl"
        onPointerDown={(e) => e.stopPropagation()}
      >
        <h2
          id="rename-modal-title"
          className="text-sm font-medium text-text-primary"
        >
          {title}
        </h2>
        <form
          className="mt-3"
          onSubmit={(e) => {
            e.preventDefault();
            onSave();
          }}
        >
          <input
            autoFocus
            className="w-full rounded-md border border-border-input bg-bg-input px-3 py-2 text-sm text-text-input outline-none focus:border-border-focus"
            value={name}
            onChange={(e) => onChangeName(e.target.value)}
            placeholder={t('placeholder')}
          />
          <div className="mt-4 flex justify-end gap-2">
            <button
              type="button"
              className="rounded-md px-3 py-1.5 text-sm text-text-secondary hover:bg-hover"
              onClick={onCancel}
            >
              {t("cancel")}
            </button>
            <button
              type="submit"
              className="rounded-md bg-bg-primary px-3 py-1.5 text-sm text-text-on-accent hover:bg-bg-primary-hover"
            >
              {t('save')}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
