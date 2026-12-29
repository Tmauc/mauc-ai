import { useState } from "react";
import { t } from "../../i18n/translator";
import type { MessageDict } from "../../i18n/types";
import { NIWA_TOOLS } from "./niwaData";

export function NiwaBench({ messages }: { readonly messages: MessageDict }) {
  const [tool, setTool] = useState(NIWA_TOOLS[0]);
  const [sample, setSample] = useState(tool.samples[0]);

  return (
    <div className="overflow-hidden rounded-xl bg-[#b7cdb9] text-[#16201c]">
      <div role="group" aria-label={t(messages, "bench.niwa.tools")} className="grid grid-cols-4">
        {NIWA_TOOLS.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === tool.id}
            onClick={() => {
              setTool(item);
              setSample(item.samples[0]);
            }}
            className={`flex cursor-pointer flex-col items-center gap-2 px-1.5 pt-4 pb-3 transition-colors focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#16201c] ${
              item.id === tool.id ? "bg-[#e2be6c]" : "hover:bg-[#cdd6cf]"
            }`}
          >
            <img
              src={`/niwa/${item.id}.webp`}
              alt=""
              width={item.art.width}
              height={item.art.height}
              className="h-[68px] w-full object-contain sm:h-[80px]"
            />
            <span className="text-[15px] leading-none font-semibold">{item.id}</span>
            <span lang="ja" className="font-[Yuji_Syuku,serif] text-[15px] leading-none">
              {item.kanji}
            </span>
          </button>
        ))}
      </div>

      <div className="bg-[#16201c] p-4 text-[#f2ecdd]">
        <p className="text-[13px] leading-relaxed">{t(messages, `bench.niwa.${tool.id}`)}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {tool.samples.map((item) => (
            <button
              key={item.command}
              type="button"
              aria-pressed={item === sample}
              onClick={() => {
                setSample(item);
              }}
              className={`cursor-pointer rounded-[4px] px-2.5 py-1.5 font-mono text-[11px] transition-colors ${
                item === sample
                  ? "bg-[#e2be6c] font-semibold text-[#16201c]"
                  : "bg-[#2b3833] text-[#f2ecdd] hover:bg-[#3a4a43]"
              }`}
            >
              {item.command}
            </button>
          ))}
        </div>
        <pre
          role="status"
          className={`mt-3 min-h-[92px] font-mono text-[11.5px] leading-relaxed break-words whitespace-pre-wrap ${
            sample.alert ? "text-[#f0cd86]" : "text-[#b7cdb9]"
          }`}
        >
          {sample.output}
        </pre>
      </div>
    </div>
  );
}
