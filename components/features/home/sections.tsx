import { ArrowUpRight } from "lucide-react";
import { CodeSnippet } from "@/components/features/home/code-snippet";

type Tone = "paper" | "ink" | "red";

const HEAD: Record<Tone, { rule: string; index: string; title: string; lead: string }> = {
  paper: {
    rule: "border-[#0E0E10]",
    index: "text-[#0E0E10]/20",
    title: "text-[#0E0E10]",
    lead: "text-[#525252]",
  },
  ink: {
    rule: "border-[#FAFAF8]/80",
    index: "text-[#FAFAF8]/20",
    title: "text-[#FAFAF8]",
    lead: "text-[#FAFAF8]/65",
  },
  red: {
    rule: "border-[#FAFAF8]/45",
    index: "text-[#FAFAF8]/45",
    title: "text-[#FAFAF8]",
    lead: "text-[#FAFAF8]/90",
  },
};

export function SectionHead({
  index,
  title,
  lead,
  tone = "paper",
}: {
  index: string;
  title: string;
  lead?: React.ReactNode;
  tone?: Tone;
}) {
  const c = HEAD[tone];
  return (
    <div className={`grid grid-cols-1 gap-x-10 gap-y-4 border-t-2 pt-7 lg:grid-cols-12 ${c.rule}`}>
      <div className={`font-mono text-[40px] font-light leading-none tracking-[-0.04em] tabular-nums lg:col-span-3 lg:text-[52px] ${c.index}`}>
        {index}
      </div>
      <div className="lg:col-span-9">
        <h2 className={`text-balance text-[32px] font-normal leading-[1.26] tracking-normal sm:text-[40px] lg:text-[44px] ${c.title}`}>
          {title}
        </h2>
        {lead && <p className={`mt-5 max-w-3xl text-pretty text-[16.5px] leading-[1.85] ${c.lead}`}>{lead}</p>}
      </div>
    </div>
  );
}

const PILLARS = [
  {
    code: "1",
    title: "轻量 · 简洁 · 自然",
    text: "轻量、简洁、一致性的语法设计，轻松掌握并快速上手使用",
  },
  {
    code: "2",
    title: "安全可靠",
    text: "强类型、静态分析与编译、内存安全、类型化错误处理，轻松编写安全可靠的软件",
  },
  {
    code: "3",
    title: "高性能",
    text: "原生机器码直编、可移植可扩展汇编、零开销 C FFI 与共享栈协程，兼具极速编译与极致执行效率",
  },
];

export function Pillars() {
  return (
    <div className="space-y-14">
      <div className="grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-3">
        {PILLARS.map((p) => (
          <div key={p.title} className="border-t border-[#FAFAF8]/35 pt-5">
            <div className="font-mono text-[12px] font-medium text-[#FAFAF8]/70">{p.code}</div>
            <h3 className="mt-3 text-[19px] font-medium leading-[1.4] tracking-normal text-[#FAFAF8]">{p.title}</h3>
            <p className="mt-3 text-pretty text-[15px] leading-[1.85] text-[#FAFAF8]/85">{p.text}</p>
          </div>
        ))}
      </div>

      {/* 双运行模式对照：与上方三列同属红底开放排版，无多余底色块 */}
      <div className="grid grid-cols-1 gap-x-12 gap-y-12 lg:grid-cols-2 lg:gap-x-16">
        <div className="border-t-2 border-[#FAFAF8]/75 pt-6">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-[15px] font-medium text-[#FAFAF8]">main.x</span>
            <span aria-hidden className="font-mono text-[13px] text-[#FAFAF8]/40">
              /
            </span>
            <span className="text-[13px] tracking-[0.04em] text-[#FAFAF8]/75">极致性能</span>
          </div>
          <h3 className="mt-5 text-[22px] font-medium leading-[1.35] tracking-normal text-[#FAFAF8]">
            无 GC 手动内存管理
          </h3>
          <ul className="mt-4 space-y-2.5 text-[15px] leading-[1.85] text-[#FAFAF8]/85">
            <li className="flex items-baseline gap-3">
              <span className="font-mono text-[11px] text-[#FAFAF8]/50">—</span>
              <span>可移植，可维护，可扩展汇编</span>
            </li>
            <li className="flex items-baseline gap-3">
              <span className="font-mono text-[11px] text-[#FAFAF8]/50">—</span>
              <span>无 GC、无协程调度、无运行时启动开销</span>
            </li>
            <li className="flex items-baseline gap-3">
              <span className="font-mono text-[11px] text-[#FAFAF8]/50">—</span>
              <span>
                遵循系统 ABI，支持 C FFI 及与{" "}
                <code className="bg-[#FAFAF8]/15 px-1.5 py-0.5 font-mono text-[12.5px] text-[#FAFAF8]">.n</code>{" "}
                模块互调
              </span>
            </li>
          </ul>
        </div>

        <div className="border-t-2 border-[#FAFAF8]/75 pt-6">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-[15px] font-medium text-[#FAFAF8]">main.n</span>
            <span aria-hidden className="font-mono text-[13px] text-[#FAFAF8]/40">
              /
            </span>
            <span className="text-[13px] tracking-[0.04em] text-[#FAFAF8]/75">简洁优雅</span>
          </div>
          <h3 className="mt-5 text-[22px] font-medium leading-[1.35] tracking-normal text-[#FAFAF8]">
            GC 与共享栈协程
          </h3>
          <ul className="mt-4 space-y-2.5 text-[15px] leading-[1.85] text-[#FAFAF8]/85">
            <li className="flex items-baseline gap-3">
              <span className="font-mono text-[11px] text-[#FAFAF8]/50">—</span>
              <span>高性能 GC 实现与类 tcmalloc 内存分配器</span>
            </li>
            <li className="flex items-baseline gap-3">
              <span className="font-mono text-[11px] text-[#FAFAF8]/50">—</span>
              <span>高性能共享栈协程调度与基于 libuv 的网络 IO</span>
            </li>
            <li className="flex items-baseline gap-3">
              <span className="font-mono text-[11px] text-[#FAFAF8]/50">—</span>
              <span>
                支持直接 <code className="bg-[#FAFAF8]/15 px-1.5 py-0.5 font-mono text-[12.5px] text-[#FAFAF8]">import</code>{" "}
                并调用{" "}
                <code className="bg-[#FAFAF8]/15 px-1.5 py-0.5 font-mono text-[12.5px] text-[#FAFAF8]">.x</code> 模块
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

const CONCURRENCY_TOKENS = ["go", "future", "channel", "select"];

const TARGET_MATRIX = [
  { os: "Linux", format: "ELF", archs: ["amd64", "arm64", "riscv64"] },
  { os: "macOS", format: "Mach-O", archs: ["amd64", "arm64"] },
  { os: "Windows", format: "COFF / PE", archs: ["amd64"] },
];

const FFI_CODE = `import libc

fn main() {
    f64 r = libc.sqrt(144.0)
    println(r) // 12.000000
}`;

const MACRO_CODE = `macro sum_to(literal n) -> {
    int total = 0
    for int i = 1; i <= n.val; i += 1 {
        total += i
    }
    return quote {
        $total
    }
}

fn main() {
    println(@sum_to(100)) // 5050
}`;

// What one VADD of an f64x8 becomes on each target, taken from the disassembly of a compiled program.
const ASM_CODE = `f64x8 s = VADD x, y`;
const ASM_ROWS = [
  { arch: "arm64", level: "NEON", inst: "fadd v.2d", count: 4 },
  { arch: "amd64", level: "SSE", inst: "addpd xmm", count: 4 },
  { arch: "amd64", level: "AVX2 · --cpu x86-64-v3", inst: "vaddpd ymm", count: 2 },
  { arch: "amd64", level: "AVX-512 · --cpu x86-64-v4", inst: "vaddpd zmm", count: 1 },
];

const TYPE_TOKENS = ["generics", "enum", "tagged union", "interface", "nullable(?)", "errable(!)"];
const TOOL_TOKENS = ["npkg", "lsp", "nax fmt", "test"];

export function Features() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      <div className="flex flex-col border-t-2 border-[#0E0E10] bg-[#FAFAF8] p-8 sm:p-9 lg:col-span-5">
        <h3 className="text-[22px] font-medium tracking-normal text-[#0E0E10]">内置并发</h3>
        <p className="mt-3 text-pretty text-[15px] leading-[1.85] text-[#525252]">
          内置并发原语 go、future、channel 与 select，基于共享栈协程，每秒能够进行数百万次的协程切换
        </p>
        <div className="mt-auto pt-8">
          <div className="grid grid-cols-2 gap-px bg-[#0E0E10]/10">
            {CONCURRENCY_TOKENS.map((token) => (
              <div key={token} className="bg-[#F0F0EE] px-4 py-3 font-mono text-[13px] font-medium text-[#0E0E10]">
                {token}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col border-t-2 border-[#0E0E10] bg-[#FAFAF8] p-8 sm:p-9 lg:col-span-7">
        <h3 className="text-[22px] font-medium tracking-normal text-[#0E0E10]">原生工具链</h3>
        <p className="mt-3 text-pretty text-[15px] leading-[1.85] text-[#525252]">
          直接编译为目标平台的机器码，不依赖 LLVM，自带汇编器以及 ELF、Mach-O、COFF/PE 链接器，支持交叉编译
        </p>
        <div className="mt-auto pt-8">
          <div className="border-t border-[#0E0E10]/15">
            {TARGET_MATRIX.map((row) => (
              <div
                key={row.os}
                className="grid grid-cols-[5.5rem_5.5rem_1fr] items-center gap-3 border-b border-[#0E0E10]/10 py-2.5 text-[13px]"
              >
                <span className="font-medium text-[#0E0E10]">{row.os}</span>
                <span className="font-mono text-[11.5px] text-[#737373]">{row.format}</span>
                <div className="flex flex-wrap gap-1.5">
                  {row.archs.map((arch) => (
                    <span key={arch} className="bg-[#F0F0EE] px-2 py-0.5 font-mono text-[11.5px] text-[#252524]">
                      {arch}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col border-t-2 border-[#0E0E10] bg-[#FAFAF8] p-8 sm:p-9 lg:col-span-6">
        <h3 className="text-[22px] font-medium tracking-normal text-[#0E0E10]">零开销 C FFI</h3>
        <p className="mt-3 text-pretty text-[15px] leading-[1.85] text-[#525252]">
          无性能损耗调用 C 标准库函数，也可以链接任意语言构建的静态库
        </p>
        <div className="mt-auto pt-8">
          <div className="overflow-x-auto bg-[#F0F0EE] px-5 py-4">
            <CodeSnippet code={FFI_CODE} theme="light" showLineNumbers className="text-[12.5px] leading-[1.75]" />
          </div>
        </div>
      </div>

      <div className="flex flex-col border-t-2 border-[#0E0E10] bg-[#FAFAF8] p-8 sm:p-9 lg:col-span-6">
        <h3 className="text-[22px] font-medium tracking-normal text-[#0E0E10]">类型系统与开发工具</h3>
        <p className="mt-3 text-pretty text-[15px] leading-[1.85] text-[#525252]">
          完善的类型系统，支持 generics、enum、tagged union、interface、nullable(?)、errable(!)。集中式包管理系统
          npkg、编辑器 lsp 支持、nax fmt，并支持直接在源码文件中编写测试
        </p>
        <div className="mt-auto space-y-4 pt-8">
          <div className="flex flex-wrap gap-1.5">
            {TYPE_TOKENS.map((chip) => (
              <span key={chip} className="bg-[#F0F0EE] px-2.5 py-1.5 font-mono text-[12px] text-[#252524]">
                {chip}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5 border-t border-[#0E0E10]/10 pt-4">
            {TOOL_TOKENS.map((chip) => (
              <span key={chip} className="bg-[#0E0E10] px-2.5 py-1.5 font-mono text-[12px] text-[#FAFAF8]">
                {chip}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col border-t-2 border-[#0E0E10] bg-[#FAFAF8] p-8 sm:p-9 lg:col-span-5">
        <h3 className="text-[22px] font-medium tracking-normal text-[#0E0E10]">编译期宏</h3>
        <p className="mt-3 text-pretty text-[15.5px] leading-[1.85] text-[#525252]">
          卫生宏在编译期展开，支持 quote 代码模板与多模式匹配，宏体可以作为编译期代码运行
        </p>
        <div className="mt-auto pt-8">
          <div className="overflow-x-auto bg-[#F0F0EE] px-5 py-4">
            <CodeSnippet code={MACRO_CODE} theme="light" showLineNumbers className="text-[12.5px] leading-[1.75]" />
          </div>
        </div>
      </div>

      <div className="flex flex-col border-t-2 border-[#0E0E10] bg-[#FAFAF8] p-8 sm:p-9 lg:col-span-7">
        <h3 className="text-[22px] font-medium tracking-normal text-[#0E0E10]">可移植汇编</h3>
        <p className="mt-3 text-pretty text-[15.5px] leading-[1.85] text-[#525252]">
          在 .x 文件中直接编写汇编，支持带类型的变量、自动寄存器分配与 ABI、128 到 512 位的 SIMD 向量类型，同一份源码可构建
          arm64、amd64 与 riscv64，并支持通过 inst 自定义机器指令
        </p>
        <div className="mt-auto space-y-4 pt-8">
          <div className="overflow-x-auto bg-[#F0F0EE] px-5 py-3">
            <CodeSnippet code={ASM_CODE} theme="light" className="text-[12.5px] leading-[1.75]" />
          </div>
          <div className="border-t border-[#0E0E10]/15">
            {ASM_ROWS.map((row) => (
              <div
                key={row.level}
                className="grid grid-cols-[4rem_minmax(0,1fr)] items-center gap-x-3 gap-y-1 border-b border-[#0E0E10]/10 py-2.5 text-[13px] sm:grid-cols-[4rem_14rem_1fr]"
              >
                <span className="font-medium text-[#0E0E10]">{row.arch}</span>
                <span className="font-mono text-[11.5px] text-[#737373]">{row.level}</span>
                <span className="col-span-2 flex items-center gap-2 sm:col-span-1">
                  <span className="bg-[#F0F0EE] px-2 py-0.5 font-mono text-[11.5px] text-[#252524]">{row.inst}</span>
                  <span className="font-mono text-[11.5px] text-[#737373]">× {row.count}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const USE_CASES = [
  { title: "服务端应用", text: "API、命令行、MCP 服务、网络中间件" },
  { title: "系统编程", text: "操作系统、物联网、容器系统" },
  { title: "游戏开发", text: "游戏引擎和游戏开发" },
  { title: "探索可能性", text: "数据库、编程教学、GUI、计算机科学 ..." },
];

export function UseCases() {
  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {USE_CASES.map(({ title, text }, i) => (
        <div key={title} className="border-t-2 border-[#0E0E10] pt-5">
          <div className="font-mono text-[12px] font-medium tracking-[0.12em] text-nax-red">
            {String(i + 1).padStart(2, "0")}
          </div>
          <h3 className="mt-3 text-[20px] font-medium leading-[1.4] tracking-normal text-[#0E0E10]">{title}</h3>
          <p className="mt-2.5 text-pretty text-[15px] leading-[1.85] text-[#525252]">{text}</p>
        </div>
      ))}
    </div>
  );
}

const PROJECTS = [
  { name: "cpui-x", text: "纯 CPU 绘制的轻量原生桌面 UI 库", href: "https://github.com/weiwenhao/cpui-x" },
  { name: "nacoo", text: "基于 cpui-x 的 macOS 启动器，体积仅 4 MB", href: "https://github.com/weiwenhao/nacoo" },
  { name: "naxui", text: "原生 GPU 绘制的声明式 UI 框架，支持桌面与 Web", href: "https://github.com/wzzc-dev/naxui" },
  { name: "Dbdriver", text: "mysql/postgresql/redis 驱动", href: "https://github.com/weiwenhao/dbdriver" },
  { name: "API Framework", text: "RESTful API 示例，亦可作为 API 框架使用", href: "https://github.com/weiwenhao/emoji-api" },
  { name: "Parker", text: "轻量打包工具", href: "https://github.com/weiwenhao/parker" },
  { name: "Llama.n", text: "Llama2 模型 nax 语言实现", href: "https://github.com/weiwenhao/llama.n" },
  { name: "Tetris Game", text: "俄罗斯方块游戏，适用于 macOS", href: "https://github.com/weiwenhao/tetris" },
  { name: "Playground Server", text: "Playground 服务端 API 实现", href: "https://github.com/weiwenhao/playground" },
];

export function ProjectList() {
  return (
    <div>
      <div className="border-b-2 border-[#0E0E10] pb-4">
        <h3 className="text-[21px] font-medium tracking-normal text-[#0E0E10]">使用 Nax 构建的项目</h3>
      </div>
      <ul className="divide-y divide-[#0E0E10]/[0.12]">
        {PROJECTS.map((p, i) => (
          <li key={p.name}>
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group -mx-3 grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 gap-y-1 px-3 py-5 transition-colors hover:bg-[#F0F0EE] md:grid-cols-[3rem_14rem_1fr_auto]"
            >
              <span className="font-mono text-[12px] tabular-nums text-nax-red">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-[17px] font-medium text-[#0E0E10] transition-colors group-hover:text-nax-red">
                {p.name}
              </span>
              <span className="col-start-2 text-[14.5px] leading-[1.75] text-[#525252] md:col-start-auto">
                {p.text}
              </span>
              <ArrowUpRight
                aria-hidden
                className="col-start-3 row-start-1 h-4 w-4 justify-self-end text-[#737373] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-nax-red md:col-start-auto md:row-start-auto"
              />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

const REGULAR_SPONSORS = ["cn-lang", "zhangchunlin", "mmachatschek", "infinilabs"];

export function Sponsors() {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="lg:col-start-4 lg:col-span-9">
        <a
          href="https://github.com/linky6565"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center justify-between gap-4 bg-[#0E0E10] p-5 text-[#FAFAF8] transition-colors hover:bg-[#17171A] sm:p-6"
        >
          <span aria-hidden className="absolute inset-y-0 left-0 w-[3px] bg-nax-red" />
          <div className="flex items-center gap-4 pl-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://github.com/linky6565.png"
              alt="linky6565 logo"
              width={48}
              height={48}
              loading="lazy"
              className="h-12 w-12 border border-[#FAFAF8]/15 bg-[#FAFAF8]/10 object-cover"
            />
            <div>
              <div className="font-mono text-[11px] font-medium tracking-[0.12em] text-[#F25C59]">特别赞助</div>
              <div className="mt-1 font-mono text-[16px] font-medium text-[#FAFAF8]">linky6565</div>
            </div>
          </div>
          <ArrowUpRight
            aria-hidden
            className="h-4 w-4 shrink-0 text-[#FAFAF8]/45 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-nax-red"
          />
        </a>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {REGULAR_SPONSORS.map((name) => (
            <a
              key={name}
              href={`https://github.com/${name}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 border border-[#0E0E10]/10 bg-[#FAFAF8] p-3.5 transition-colors hover:border-[#0E0E10]"
            >
              <div className="flex min-w-0 items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://github.com/${name}.png`}
                  alt={`${name} logo`}
                  width={32}
                  height={32}
                  loading="lazy"
                  className="h-8 w-8 shrink-0 bg-[#F0F0EE] object-cover"
                />
                <span className="truncate font-mono text-[13px] text-[#252524] group-hover:text-[#0E0E10]">
                  {name}
                </span>
              </div>
              <ArrowUpRight
                aria-hidden
                className="h-3.5 w-3.5 shrink-0 text-[#737373] transition-colors group-hover:text-nax-red"
              />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
