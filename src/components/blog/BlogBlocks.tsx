import React from "react";
import type { BlogBlock } from "@/data/blogs";

export default function BlogBlocks({ blocks }: { blocks: BlogBlock[] }) {
  return (
    <div className="flex flex-col gap-6 text-[#374151] text-[16px] sm:text-[17px] leading-[1.75] font-sans">
      {blocks.map((block, idx) => {
        if (block.type === "heading") {
          return (
            <h2
              key={idx}
              className="mt-4 text-[22px] sm:text-[26px] font-medium tracking-[-0.02em] leading-[1.25] text-[#111827]"
            >
              {block.text}
            </h2>
          );
        }

        if (block.type === "ordered-list") {
          return (
            <ol key={idx} className="flex flex-col gap-4 pl-0 list-none">
              {block.items.map((item, itemIdx) => (
                <li
                  key={itemIdx}
                  className="flex gap-3.5 rounded-[10px] border border-[#E5E7EB] bg-[#F9FAFB]/70 p-4 sm:p-5"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#111827] text-white text-xs font-mono font-semibold mt-0.5">
                    {itemIdx + 1}
                  </span>
                  <p className="m-0 text-[15px] sm:text-[16px] leading-[1.7] text-[#374151]">
                    <strong className="font-semibold text-[#111827]">{item.title}</strong>{" "}
                    {item.body}
                  </p>
                </li>
              ))}
            </ol>
          );
        }

        if (block.type === "key-points") {
          return (
            <div key={idx} className="flex flex-col gap-3.5">
              {block.items.map((item, itemIdx) => (
                <p key={itemIdx} className="m-0 pl-4 border-l-2 border-[#111827]/20">
                  <strong className="font-semibold text-[#111827]">{item.title}</strong>{" "}
                  {item.body}
                </p>
              ))}
            </div>
          );
        }

        if (block.type === "unordered-list") {
          return (
            <ul key={idx} className="flex flex-col gap-2.5 pl-5 list-disc marker:text-[#111827]">
              {block.items.map((item, itemIdx) => (
                <li key={itemIdx} className="text-[15.5px] sm:text-[16.5px] text-[#374151]">
                  {item}
                </li>
              ))}
            </ul>
          );
        }

        if (block.type === "flow") {
          return (
            <div
              key={idx}
              className="flex flex-wrap items-center gap-2 rounded-[10px] border border-[#E5E7EB] bg-[#F9FAFB] p-4 sm:p-5"
            >
              {block.steps.map((step, stepIdx) => (
                <React.Fragment key={stepIdx}>
                  <span className="inline-flex items-center rounded-[6px] bg-white border border-[#E5E7EB] px-3 py-1.5 text-[13px] sm:text-[13.5px] font-medium text-[#111827] shadow-2xs">
                    {step}
                  </span>
                  {stepIdx < block.steps.length - 1 && (
                    <span className="text-[#9CA3AF] font-mono text-sm select-none">→</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          );
        }

        if (block.type === "table") {
          return (
            <div
              key={idx}
              className="w-full overflow-x-auto rounded-[10px] border border-[#E5E7EB] bg-white"
            >
              <table className="w-full min-w-[560px] border-collapse text-left text-[14px] sm:text-[15px]">
                <thead>
                  <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB]">
                    {block.headers.map((header, hIdx) => (
                      <th
                        key={hIdx}
                        className="px-4 py-3 font-semibold text-[#111827]"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F3F4F6]">
                  {block.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-[#F9FAFB]/60 transition-colors">
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-4 py-3.5 align-top leading-relaxed ${
                            cIdx === 0
                              ? "font-medium text-[#111827]"
                              : cIdx === 2
                                ? "text-[#111827]"
                                : "text-[#4B5563]"
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        return (
          <p key={idx} className="m-0">
            {block.lead && (
              <strong className="font-semibold text-[#111827]">{block.lead} </strong>
            )}
            {block.text}
          </p>
        );
      })}
    </div>
  );
}
