"use client";

import { useMemo, useState } from "react";
import {
  COMPLETIONS_KEY,
  DEFAULT_SETTINGS,
  SETTINGS_KEY,
  SCHEDULE_ANCHOR_KEY,
  getOrCreateScheduleAnchor,
  useLocalStorageState,
  type CompletionMap,
  type Settings,
} from "../../lib/storage";

export default function SettingsPage() {
  const [settings, setSettings] = useLocalStorageState<Settings>(
    SETTINGS_KEY,
    DEFAULT_SETTINGS
  );
  const [completions, setCompletions] = useLocalStorageState<CompletionMap>(
    COMPLETIONS_KEY,
    {}
  );
  const [importText, setImportText] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  const exportPayload = useMemo(
    () => ({
      exportedAt: new Date().toISOString(),
      settings,
      completions,
      scheduleAnchor: getOrCreateScheduleAnchor(),
    }),
    [settings, completions]
  );

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(exportPayload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "fitness-dashboard-backup.json";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const applyImport = (raw: string) => {
    try {
      const parsed = JSON.parse(raw) as {
        settings?: Settings;
        completions?: CompletionMap;
        scheduleAnchor?: string;
      };
      if (parsed.settings) {
        setSettings(parsed.settings);
      }
      if (parsed.completions) {
        setCompletions(parsed.completions);
      }
      if (parsed.scheduleAnchor) {
        if (typeof window !== "undefined") {
          window.localStorage.setItem(SCHEDULE_ANCHOR_KEY, parsed.scheduleAnchor);
        }
      }
      setStatus("Import successful.");
    } catch {
      setStatus("Import failed. Invalid JSON.");
    }
  };

  const handleFile = (file: File | null) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      applyImport(String(reader.result ?? ""));
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-8 fade-up">
      <div className="rounded-3xl border border-white/5 bg-white/5 p-6">
        <div className="text-xs uppercase tracking-[0.3em] text-white/40">
          Settings
        </div>
        <div className="mt-2 text-2xl font-semibold text-white">
          Personal targets
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-white/5 bg-white/5 p-6">
          <div className="text-sm uppercase tracking-[0.3em] text-white/40">
            Targets
          </div>
          <div className="mt-4 grid gap-4">
            <label className="text-sm text-white/70">
              Target weight (kg)
              <input
                type="number"
                value={settings.targetWeight}
                onChange={(event) =>
                  setSettings({
                    ...settings,
                    targetWeight: Number(event.target.value),
                  })
                }
                className="mt-2 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-white"
              />
            </label>
            <label className="text-sm text-white/70">
              Calorie target (kcal)
              <input
                type="number"
                value={settings.calorieTarget}
                onChange={(event) =>
                  setSettings({
                    ...settings,
                    calorieTarget: Number(event.target.value),
                  })
                }
                className="mt-2 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-white"
              />
            </label>
            <label className="text-sm text-white/70">
              Water multiplier (ml/kg)
              <input
                type="number"
                value={settings.waterMlPerKg}
                onChange={(event) =>
                  setSettings({
                    ...settings,
                    waterMlPerKg: Number(event.target.value),
                  })
                }
                className="mt-2 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-white"
              />
            </label>
          </div>
        </div>

        <div className="rounded-3xl border border-white/5 bg-white/5 p-6">
          <div className="text-sm uppercase tracking-[0.3em] text-white/40">
            Backup
          </div>
          <p className="mt-3 text-sm text-white/60">
            Export or import your local data to keep backups without a database.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              onClick={handleExport}
              className="rounded-full bg-cyan-400/20 px-5 py-3 text-xs uppercase tracking-[0.3em] text-cyan-200 transition hover:bg-cyan-400/30"
            >
              Export JSON
            </button>
            <label className="rounded-full border border-white/10 px-5 py-3 text-xs uppercase tracking-[0.3em] text-white/60 hover:bg-white/5">
              Import file
              <input
                type="file"
                accept="application/json"
                onChange={(event) => handleFile(event.target.files?.[0] ?? null)}
                className="hidden"
              />
            </label>
          </div>

          <div className="mt-6">
            <div className="text-xs uppercase tracking-[0.2em] text-white/40">
              Paste JSON backup
            </div>
            <textarea
              value={importText}
              onChange={(event) => setImportText(event.target.value)}
              rows={6}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-black/40 p-4 text-sm text-white"
            />
            <button
              onClick={() => applyImport(importText)}
              className="mt-3 rounded-full border border-white/10 px-5 py-3 text-xs uppercase tracking-[0.3em] text-white/60 hover:bg-white/5"
            >
              Import JSON
            </button>
            {status && (
              <div className="mt-2 text-sm text-white/60">{status}</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
