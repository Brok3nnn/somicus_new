import type { ReactNode } from "react";
import { clsx } from "clsx";
import type { BoardProgram, DemoExample, Plan, PropertyProgram, ServiceProgram, WorkshopProgram, YardProgram } from "@/content/demo";

/** What Somicus is doing in the program right now. */
export interface ProgramState {
  /** The order form is open */
  open: boolean;
  /** Index of the field that is being written */
  typing: number;
  pressed: "new" | "save" | null;
  /** The new record is in the list */
  saved: boolean;
  /** The follow-up is done too: slot planned, skip reserved, parts listed */
  placed: boolean;
  status: string;
}

interface Props<P> {
  program: P;
  state: ProgramState;
  saveLabel: string;
}

const GLYPHS = {
  page: "M4 1.5h5.5L13 5v9.5H4zM9.5 1.5V5H13",
  save: "M2 2h10l2 2v10H2zM5 2v4h6V2M4.5 14V9h7v5",
  copy: "M2 2h8v9H2zM6 11v3h8V5h-4",
  cross: "M3 3l10 10M13 3L3 13",
  check: "M2.5 8.5l3.5 4 7.5-9",
  back: "M12 3L4 8l8 5z",
  next: "M4 3l8 5-8 5z",
  convert: "M1.5 2h6v6h-6zM8.5 11.5h3.5V7M9.5 9L12 6.5 14.5 9M3 11h4v3.5H3z",
  folder: "M1.5 4h5l1.5 2h6.5v8h-13z",
  person: "M8 8.5a3 3 0 100-6 3 3 0 000 6zM2.5 14.5c.5-3 2.5-4.5 5.5-4.5s5 1.5 5.5 4.5z",
  box: "M2 5l6-3 6 3v7l-6 3-6-3zM2 5l6 3 6-3M8 8v7",
  clock: "M8 1.5a6.5 6.5 0 100 13 6.5 6.5 0 000-13zM8 4.5V8l2.5 2",
};
type GlyphName = keyof typeof GLYPHS;

function Glyph({ name, color, fill = "#fff", size = 16 }: { name: GlyphName; color: string; fill?: string; size?: number }) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} aria-hidden="true" className="shrink-0">
      <path d={GLYPHS[name]} fill={fill} stroke={color} strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  );
}

function Controls({ className }: { className: string }) {
  return (
    <span aria-hidden="true" className="flex gap-0.5">
      {["_", "□", "×"].map((c) => (
        <span key={c} className={clsx("grid h-[17px] w-[20px] place-items-center text-[11px] leading-none", className)}>
          {c}
        </span>
      ))}
    </span>
  );
}

/** Label and input. The value is written while Somicus is at this field. */
function Field({ label, value, index, on, active, box, grid }: { label: string; value: string; index: number; on: boolean; active: boolean; box: string; grid: string }) {
  return (
    <div className={clsx("grid items-center", grid)}>
      <span className="truncate pr-1">{label}</span>
      <span
        data-target={`f${index}`}
        className={clsx("h-[25px] truncate px-1.5 leading-[23px] outline-2", box, active ? "outline-violet" : "outline-transparent")}
      >
        <span className="typed" data-on={on}>
          {value}
        </span>
      </span>
    </div>
  );
}

function Fields({ fields, state, keep, box, grid }: { fields: { label: string; value: string }[]; state: ProgramState; keep?: boolean; box: string; grid: string }) {
  return fields.map((f, i) => (
    <Field
      key={f.label}
      {...f}
      index={i}
      on={(state.open && state.typing >= i) || (!!keep && state.saved)}
      active={state.open && state.typing === i}
      box={box}
      grid={grid}
    />
  ));
}

/** Rows for people or vehicles, columns for hours. */
function Planner({ plan, placed, bar, line, head, rowHeight }: { plan: Plan; placed: boolean; bar: string; line: string; head: string; rowHeight: number }) {
  const span = plan.to - plan.from;
  const place = (start: number, length: number) => ({ left: `${((start - plan.from) / span) * 100}%`, width: `${(length / span) * 100}%` });
  const hours = Array.from({ length: span / 2 }, (_, i) => plan.from + i * 2);
  return (
    <div className="text-[12px] sm:text-[13px]">
      <div className={clsx("grid grid-cols-[78px_minmax(0,1fr)] sm:grid-cols-[104px_minmax(0,1fr)]", head)}>
        <span className="truncate px-2 py-0.5 font-bold">{plan.title}</span>
        <span className="flex">
          {hours.map((h) => (
            <span key={h} className="flex-1 py-0.5 pl-1">
              {h}
            </span>
          ))}
        </span>
      </div>
      {plan.rows.map((row, r) => (
        <div key={row.name} className={clsx("grid grid-cols-[78px_minmax(0,1fr)] border-t sm:grid-cols-[104px_minmax(0,1fr)]", line)} style={{ height: rowHeight }}>
          <span className="truncate px-2" style={{ lineHeight: `${rowHeight - 1}px` }}>
            {row.name}
          </span>
          <span className={clsx("relative border-l", line)}>
            {row.jobs.map(([start, length, text]) => (
              <span
                key={text}
                className={clsx("absolute inset-y-[3px] truncate px-1.5", bar)}
                style={{ ...place(start, length), lineHeight: `${rowHeight - 8}px` }}
              >
                {text}
              </span>
            ))}
            {plan.slot.row === r ? (
              <span
                data-target="result"
                className={clsx(
                  "absolute inset-y-[2px] truncate bg-violet px-1.5 font-bold text-white transition-[opacity,transform] duration-500",
                  placed ? "opacity-100" : "translate-y-3 opacity-0",
                )}
                style={{ ...place(plan.slot.start, plan.slot.length), lineHeight: `${rowHeight - 5}px` }}
              >
                {plan.slot.text}
              </span>
            ) : null}
          </span>
        </div>
      ))}
    </div>
  );
}

function Table({ columns, widths, rows, newRow, state, head, line, rowClass }: { columns: string[]; widths: string[]; rows: string[][]; newRow: string[]; state: ProgramState; head: string; line: string; rowClass?: string[] }) {
  return (
    <table className="w-full table-fixed border-collapse text-left">
      <thead className={head}>
        <tr>
          {columns.map((c, i) => (
            <th key={c} className={clsx("truncate px-2 py-1 font-normal", widths[i])}>
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {state.saved ? (
          <tr className="bg-mid font-bold">
            {[...newRow, state.status].map((c, i) => (
              <td key={i} className="truncate px-2 py-1">
                {c}
              </td>
            ))}
          </tr>
        ) : null}
        {rows.map((row, r) => (
          <tr key={row[0]} className={clsx("border-b", line, rowClass?.[r])}>
            {row.map((c, i) => (
              <td key={i} className="truncate px-2 py-1">
                {c}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const frame = "absolute inset-0 flex flex-col overflow-hidden text-[13px] leading-[1.35] tracking-normal text-black";

/** Installer: document types as tabs, a list of actions on the side, technicians for today below. */
function Service({ program: p, state, saveLabel }: Props<ServiceProgram>) {
  const icons: GlyphName[] = ["page", "folder", "copy", "clock", "person"];
  const button = (pressed: boolean) =>
    clsx("rounded-[3px] border border-[#8f9aa5] px-4 py-0.5", pressed ? "bg-[#bcd3e8]" : "bg-gradient-to-b from-white to-[#dfe4e8]");
  return (
    <div className={clsx(frame, "rounded-[6px] border border-[#6f93b5] bg-[#eef1f4] font-[Segoe_UI,Tahoma,sans-serif]")}>
      <div className="flex items-center justify-between bg-gradient-to-b from-[#d5e5f4] to-[#a9c7e3] py-1 pr-1.5 pl-3">
        <span>{p.title}</span>
        <Controls className="rounded-[2px] border border-[#7f9db9] bg-white/60" />
      </div>
      <div className="flex gap-0.5 border-b border-[#a7b0b8] px-1.5 pt-1.5">
        {p.tabs.map((t, i) => (
          <span key={t} className={clsx("truncate rounded-t-[3px] border border-b-0 border-[#a7b0b8] px-2 sm:px-3", i === 1 ? "-mb-px bg-white pt-1 pb-1.5 font-bold" : "bg-[#dde2e7] py-1")}>
            {t}
          </span>
        ))}
      </div>
      <div className="flex min-h-0 flex-1 bg-white">
        <ul className="hidden w-[186px] shrink-0 border-r border-[#c3cad0] bg-[#f6f8f9] p-1.5 text-[#0d5a63] sm:block">
          {p.actions.map((a, i) => (
            <li
              key={a}
              data-target={i === 0 ? "new" : undefined}
              className={clsx("flex items-center gap-2 px-1.5 py-1", i === 0 && state.pressed === "new" && "bg-[#cfe3f5]")}
            >
              <Glyph name={icons[i]} color="#47727a" fill={i % 2 ? "#ffe3a0" : "#fff"} />
              <span className="truncate">{a}</span>
            </li>
          ))}
        </ul>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="px-2 pt-2 sm:hidden">
            <span data-target="new" className={clsx("inline-block", button(state.pressed === "new"))}>
              {p.actions[0]}
            </span>
          </div>
          {state.open ? (
            <div className="grid content-start gap-x-5 gap-y-1.5 p-2.5 sm:grid-cols-2 sm:p-3.5">
              <p className="text-[15px] font-bold sm:col-span-2">{p.form}</p>
              <Fields fields={p.fields} state={state} box="border border-[#a9a58a] bg-[#fff9c9]" grid="grid-cols-[78px_minmax(0,1fr)]" />
              <span className="justify-self-end">
                <span data-target="save" className={clsx("inline-block", button(state.pressed === "save"))}>
                  {saveLabel}
                </span>
              </span>
            </div>
          ) : (
            <Table columns={p.columns} widths={["w-[17%] sm:w-[12%]", "w-[33%]", "w-[29%] sm:w-[33%]", "w-[21%] sm:w-[22%]"]} rows={p.rows} newRow={p.newRow} state={state} head="border-b border-[#c3cad0] text-[#3c4650]" line="border-[#e6eaed]" />
          )}
        </div>
      </div>
      <div className="border-t border-[#a7b0b8] bg-[#f6f8f9]">
        <Planner plan={p.plan} placed={state.placed} bar="rounded-[2px] bg-[#9fc3df]" line="border-[#d3dade]" head="bg-[#e3e8ec]" rowHeight={26} />
      </div>
    </div>
  );
}

/** Haulier: the board with trucks and hours is the main thing, orders wait below. */
function Board({ program: p, state, saveLabel }: Props<BoardProgram>) {
  const button = (pressed: boolean) => clsx("inline-block border border-[#003c74] px-3 py-px", pressed ? "bg-[#d8d2bd]" : "bg-gradient-to-b from-white to-[#e4e0d0]");
  const panel = "min-w-0 flex-col overflow-hidden border border-[#7f9db9] bg-white";
  const bar = "truncate bg-gradient-to-b from-[#f7d08a] to-[#eda94a] px-2 py-0.5 font-bold";
  return (
    <div className={clsx(frame, "rounded-t-[7px] border-[3px] border-t-0 border-[#1c50c9] bg-[#ece9d8] font-[Tahoma,Verdana,sans-serif]")}>
      <div className="flex items-center justify-between bg-gradient-to-b from-[#3f86f5] via-[#1f5be0] to-[#1547b8] px-2 py-1 font-bold text-white">
        <span>{p.title}</span>
        <Controls className="rounded-[3px] border border-white/70 bg-[#3a75e8] text-white" />
      </div>
      <div className="flex items-center gap-1.5 overflow-hidden border-b border-[#aca899] px-1.5 py-1 whitespace-nowrap">
        <span data-target="new" className={button(state.pressed === "new")}>
          {p.tools[0]}
        </span>
        {p.tools.slice(1).map((t, i) => (
          <span key={t} className={clsx("px-1.5 py-px", i > 0 && "hidden sm:inline", i === 0 && "bg-white outline outline-[#aca899]")}>
            {t}
          </span>
        ))}
        <span aria-hidden="true" className="ml-auto flex gap-1">
          {["#3fa142", "#e2b91f", "#d2402f"].map((c) => (
            <span key={c} className="h-3.5 w-3.5 border border-black/40" style={{ backgroundColor: c }} />
          ))}
        </span>
      </div>
      <div className="bg-[#fffef6]">
        <Planner plan={p.plan} placed={state.placed} bar="border border-[#3c8a2e] bg-gradient-to-b from-[#c9f0a8] to-[#8ed468]" line="border-[#d8d3bd]" head="bg-[#dbe7fb]" rowHeight={28} />
      </div>
      <div className="flex min-h-0 flex-1 gap-1.5 border-t border-[#aca899] p-1.5">
        <div className={clsx(panel, "flex-1 sm:flex", state.open ? "hidden" : "flex")}>
          <p className={bar}>{p.listTitle}</p>
          <Table columns={p.columns} widths={["w-[17%]", "w-[32%]", "w-[29%]", "w-[22%]"]} rows={p.rows} newRow={p.newRow} state={state} head="bg-[#ece9d8]" line="border-[#ece9d8]" />
        </div>
        <div className={clsx(panel, "flex-1 sm:flex", state.open ? "flex" : "hidden")}>
          <p className={bar}>{p.form}</p>
          <div className={clsx("grid flex-1 content-start gap-x-3 gap-y-1 bg-[#ece9d8] p-2 sm:[&>:last-child]:pr-[92px]", !state.open && "[&>*]:opacity-45")}>
            <Fields fields={p.fields} state={state} box="border border-[#7f9db9] bg-white" grid="grid-cols-[82px_minmax(0,1fr)]" />
          </div>
          <div className="bg-[#ece9d8] px-2 pb-1.5 text-right sm:absolute sm:right-3.5 sm:bottom-2.5 sm:p-0">
            <span data-target="save" className={button(state.pressed === "save")}>
              {saveLabel}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

const raised = "border border-t-white border-l-white border-r-[#6f6f6f] border-b-[#6f6f6f]";
const sunken = "border border-t-[#6f6f6f] border-l-[#6f6f6f] border-r-white border-b-white";

/** Waste company: grey Windows 98 mask, one toolbar for everything, the stock of skips always in view. */
function Yard({ program: p, state }: Props<YardProgram>) {
  const icons: GlyphName[] = ["page", "save", "cross", "back", "next", "check"];
  const colors = ["#33527f", "#1f2f8a", "#b3261e", "#1f2f8a", "#1f2f8a", "#2d7a2d"];
  return (
    <div className={clsx(frame, raised, "bg-[#c6c3bd] font-['MS_Sans_Serif',Arial,sans-serif]")}>
      <div className="flex items-center justify-between bg-[#0b2f6b] px-1.5 py-[3px] font-bold text-white">
        <span>{p.title}</span>
        <Controls className={clsx(raised, "bg-[#c6c3bd] text-black")} />
      </div>
      <div className="flex gap-0.5 border-b border-[#8b8b8b] p-1">
        {p.tools.map((t, i) => {
          const name = i === 0 ? "new" : i === 1 ? "save" : undefined;
          return (
            <span
              key={t}
              data-target={name}
              className={clsx("w-[74px] flex-col items-center gap-0.5 py-0.5 text-[12px]", i > 3 ? "hidden sm:flex" : "flex", name && state.pressed === name ? sunken : raised)}
            >
              <Glyph name={icons[i]} color={colors[i]} fill={i === 2 || i === 5 ? "none" : i > 2 ? "#1f2f8a" : "#fff"} />
              {t}
            </span>
          );
        })}
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-1.5 p-1.5 sm:flex-row">
        <div className={clsx(sunken, "shrink-0 overflow-hidden bg-white sm:w-[270px]")}>
          <table className="w-full table-fixed border-collapse text-left">
            <thead className="bg-[#c6c3bd]">
              <tr>
                {p.stockColumns.map((c, i) => (
                  <th key={c} className={clsx("truncate border-r border-b border-[#8b8b8b] px-1.5 py-0.5 font-normal", ["w-[56%]", "w-[22%]", "w-[22%]"][i])}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {p.stock.map(([name, total, free], i) => {
                const mine = i === p.reserved;
                return (
                  <tr key={name} className={clsx(mine && (state.open || state.saved) && "bg-[#5ff0f0]", i > 4 && "max-sm:hidden")}>
                    <td className="truncate border-r border-b border-[#d0d0d0] px-1.5 py-0.5">{name}</td>
                    <td className="border-r border-b border-[#d0d0d0] px-1.5 text-right">{total}</td>
                    <td
                      data-target={mine ? "result" : undefined}
                      className={clsx("border-b border-[#d0d0d0] px-1.5 text-right", mine && state.placed && "bg-violet font-bold text-white")}
                    >
                      {mine && state.placed ? Number(free) - 1 : free}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {state.open ? (
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-3 pb-2">
              <span className="border border-[#1d6b1d] bg-[#39e639] px-4 py-0.5 font-bold">{p.badge}</span>
              <span>{p.form}</span>
            </div>
            <div className="grid gap-1 border border-[#8b8b8b] p-2 shadow-[inset_1px_1px_0_#fff] sm:gap-1.5 sm:p-3">
              <Fields fields={p.fields} state={state} box={clsx(sunken, "bg-white")} grid="grid-cols-[84px_minmax(0,1fr)] sm:max-w-[430px]" />
            </div>
          </div>
        ) : (
          <div className={clsx(sunken, "min-w-0 flex-1 overflow-hidden bg-white")}>
            <Table columns={p.columns} widths={["w-[17%] sm:w-[13%]", "w-[33%]", "w-[27%]", "w-[23%] sm:w-[27%]"]} rows={p.rows} newRow={p.newRow} state={state} head="bg-[#c6c3bd]" line="border-[#d0d0d0]" rowClass={["", "bg-[#ffff9c]", "", "bg-[#ffff9c]", "", ""]} />
          </div>
        )}
      </div>
    </div>
  );
}

/** Joiner: ribbon on top, projects as a tree from quote to production, parts list next to it. */
function Workshop({ program: p, state }: Props<WorkshopProgram>) {
  const ribbon: { icon: GlyphName; target?: "new" | "save" }[] = [{ icon: "convert", target: "new" }, { icon: "save", target: "save" }, { icon: "copy" }, { icon: "box" }, { icon: "cross" }];
  const nav: GlyphName[] = ["folder", "person", "box", "clock"];
  const filled = state.open || state.saved;
  const lineRow = "grid grid-cols-[14px_84px_52px_minmax(0,1fr)] items-center gap-1.5 px-2 py-[3px] sm:grid-cols-[14px_84px_58px_minmax(0,1fr)]";
  return (
    <div className={clsx(frame, "border border-[#9a9a9a] bg-[#f3f3f3] font-[Calibri,Segoe_UI,sans-serif] sm:text-[14px]")}>
      <div className="flex items-center justify-between bg-[#8a4b1f] py-1 pr-1.5 pl-3 text-white">
        <span>{p.title}</span>
        <Controls className="text-white" />
      </div>
      <div className="flex gap-4 bg-white px-3 pt-1 text-[13px]">
        {p.tabs.map((t, i) => (
          <span key={t} className={clsx("pb-0.5", i === 0 && "border-b-2 border-[#8a4b1f] font-bold")}>
            {t}
          </span>
        ))}
      </div>
      <div className="flex gap-1 border-b border-[#c4c4c4] bg-white px-2 py-1">
        {p.ribbon.map((label, i) => (
          <span
            key={label}
            data-target={ribbon[i].target}
            className={clsx(
              "flex-col items-center justify-start gap-0.5 rounded-[2px] px-2 py-0.5 text-center text-[12px] leading-[1.15]",
              i > 2 ? "hidden sm:flex" : "flex",
              i === 0 ? "w-[104px]" : "w-[78px]",
              ribbon[i].target && state.pressed === ribbon[i].target && "bg-[#f3dcc9] outline outline-[#c98a5c]",
            )}
          >
            <Glyph name={ribbon[i].icon} color="#5c5c5c" fill={i === 4 ? "none" : "#f0d9c4"} size={22} />
            {label}
          </span>
        ))}
      </div>
      <div className="flex min-h-0 flex-1 max-sm:flex-col">
        <ul className="hidden w-[92px] shrink-0 border-r border-[#c4c4c4] bg-[#e8e8e8] py-1 text-center text-[12px] sm:block">
          {p.nav.map((n, i) => (
            <li key={n} className={clsx("grid justify-items-center gap-0.5 py-1.5", i === 0 && "bg-white font-bold")}>
              <Glyph name={nav[i]} color="#5c5c5c" fill="#f0d9c4" size={20} />
              {n}
            </li>
          ))}
        </ul>
        <div className={clsx("min-w-0 overflow-hidden bg-white sm:block sm:flex-1", state.open ? "hidden" : !state.saved && "flex-1")}>
          {p.groups.map((g, i) => (
            <div key={g.name} className={clsx(i === 2 && state.saved && "max-sm:hidden")}>
              <p className="truncate border-b border-[#dcdcdc] bg-[#f3f3f3] px-2 py-[3px] font-bold">▾ {g.name}</p>
              {g.lines.map((l) => (
                <p key={l[1]} className={lineRow}>
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: l[3] }} />
                  <span className="truncate">{l[0]}</span>
                  <span>{l[1]}</span>
                  <span className="truncate">{l[2]}</span>
                </p>
              ))}
              {i === 0 && state.saved ? (
                <p className={clsx(lineRow, "bg-mid font-bold")}>
                  <span className="h-3 w-3 rounded-full bg-violet" />
                  <span className="truncate">{p.newLine[0]}</span>
                  <span>{p.newLine[1]}</span>
                  <span className="truncate">{state.status}</span>
                </p>
              ) : null}
            </div>
          ))}
        </div>
        <div className={clsx("min-w-0 flex-[1.15] flex-col border-[#c4c4c4] sm:flex sm:border-l", filled ? "flex" : "hidden")}>
          <p className="border-b border-[#c4c4c4] bg-[#4a4a4a] px-2.5 py-[3px] text-white">{p.form}</p>
          <div className={clsx("grid gap-x-3 gap-y-1 p-2 sm:grid-cols-2", !filled && "opacity-45", state.saved && "max-sm:hidden")}>
            <Fields fields={p.fields} state={state} keep box="border border-[#ababab] bg-white" grid="grid-cols-[62px_minmax(0,1fr)]" />
          </div>
          <div className="flex-1 border-t border-[#c4c4c4] bg-white">
            <div className="grid grid-cols-[minmax(0,1fr)_48px_104px] bg-[#f0e4da] px-2 py-[3px] font-bold">
              {p.partsColumns.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
            <div data-target="result">
              {p.parts.map((row, i) => (
                <p
                  key={row[0]}
                  className={clsx("grid grid-cols-[minmax(0,1fr)_48px_104px] border-b border-[#ececec] px-2 py-[2px] transition-[opacity,transform] duration-300", state.placed ? "opacity-100" : "translate-y-2 opacity-0")}
                  style={{ transitionDelay: state.placed ? `${i * 130}ms` : "0ms" }}
                >
                  {row.map((c) => (
                    <span key={c} className="truncate">
                      {c}
                    </span>
                  ))}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Property manager: buildings and units as a tree, cases next to it, letters below. */
function Property({ program: p, state, saveLabel }: Props<PropertyProgram>) {
  const button = (pressed: boolean) =>
    clsx("inline-block rounded-[2px] border border-[#5f8a86] px-3 py-0.5", pressed ? "bg-[#9cc7c2]" : "bg-gradient-to-b from-white to-[#cfe3e0]");
  const busy = state.open || state.saved;
  return (
    <div className={clsx(frame, "border-2 border-[#2c6e69] bg-[#dcebe9] font-[Verdana,Tahoma,sans-serif] text-[12px] sm:text-[13px]")}>
      <div className="flex items-center justify-between bg-[#2c6e69] py-1 pr-1.5 pl-2 font-bold text-white">
        <span>{p.title}</span>
        <Controls className="border border-white/60 text-white" />
      </div>
      <div className="flex items-center gap-1 overflow-hidden border-b border-[#8fb5b1] px-1.5 py-1.5 whitespace-nowrap">
        <span data-target="new" className={button(state.pressed === "new")}>
          {p.tools[0]}
        </span>
        {p.tools.slice(1).map((t, i) => (
          <span key={t} className={clsx("px-2 py-0.5", i > 0 && "hidden sm:inline")}>
            {t}
          </span>
        ))}
      </div>
      <div className="flex min-h-0 flex-1">
        <div className="hidden w-[216px] shrink-0 border-r border-[#8fb5b1] bg-white sm:block">
          <p className="bg-[#b9d6d3] px-2 py-1 font-bold">{p.treeTitle}</p>
          {p.houses.map((house, h) => (
            <div key={house.name}>
              <p className="flex items-center gap-1.5 px-2 pt-1.5">
                <span className="w-3 text-[10px]">{house.units.length ? "▼" : "▶"}</span>
                <Glyph name="folder" color="#8a6a1c" fill="#ffe08a" size={15} />
                {house.name}
              </p>
              {house.units.map(([unit, tenant], u) => {
                const mine = busy && p.found[0] === h && p.found[1] === u;
                return (
                  <p key={unit} className={clsx("mt-0.5 ml-[21px] flex gap-3 border-l border-dotted border-[#8fb5b1] py-0.5 pl-4", mine && "bg-[#ffe08a] font-bold")}>
                    <span className="w-[52px]">{unit}</span>
                    {tenant}
                  </p>
                );
              })}
            </div>
          ))}
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          {state.open ? (
            <div className="grid flex-1 content-start gap-1.5 p-3 sm:gap-2 sm:px-5">
              <p className="font-bold">{p.form}</p>
              <Fields fields={p.fields} state={state} box="border border-[#5f8a86] bg-white" grid="grid-cols-[84px_minmax(0,1fr)] sm:max-w-[440px]" />
              <span className="sm:max-w-[440px] sm:text-right">
                <span data-target="save" className={button(state.pressed === "save")}>
                  {saveLabel}
                </span>
              </span>
            </div>
          ) : (
            <div className="flex-1 bg-white">
              <Table columns={p.columns} widths={["w-[15%] sm:w-[12%]", "w-[31%]", "w-[30%]", "w-[24%] sm:w-[27%]"]} rows={p.rows} newRow={p.newRow} state={state} head="bg-[#b9d6d3]" line="border-[#d5e6e4]" />
            </div>
          )}
          <div className="border-t border-[#8fb5b1] bg-[#f4f9f8]">
            <p className="bg-[#b9d6d3] px-2 py-1 font-bold">{p.lettersTitle}</p>
            <div data-target="result" className="min-h-[56px]">
              {p.letters.map(([to, text], i) => (
                <p
                  key={to}
                  className={clsx(
                    "grid grid-cols-[92px_minmax(0,1fr)] border-b border-[#d5e6e4] px-2 py-1 transition-[opacity,transform,background-color] duration-300 sm:grid-cols-[110px_minmax(0,1fr)_84px]",
                    state.placed ? "bg-mid font-bold opacity-100" : "translate-y-2 opacity-0",
                  )}
                  style={{ transitionDelay: state.placed ? `${i * 180}ms` : "0ms" }}
                >
                  <span className="truncate">{to}</span>
                  <span className="truncate">{text}</span>
                  <span className="hidden sm:block">{state.status}</span>
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function OldProgram({ program, state, saveLabel }: { program: DemoExample["program"]; state: ProgramState; saveLabel: string }): ReactNode {
  switch (program.kind) {
    case "service":
      return <Service program={program} state={state} saveLabel={saveLabel} />;
    case "board":
      return <Board program={program} state={state} saveLabel={saveLabel} />;
    case "yard":
      return <Yard program={program} state={state} saveLabel={saveLabel} />;
    case "property":
      return <Property program={program} state={state} saveLabel={saveLabel} />;
    case "workshop":
      return <Workshop program={program} state={state} saveLabel={saveLabel} />;
  }
}
