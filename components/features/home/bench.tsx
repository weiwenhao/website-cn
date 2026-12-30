type Row = { name: string; value: number; label: string };

type Chart = {
  id: string;
  title: string;
  unit: string;
  better: string;
  rows: Row[];
};

type ModeGroup = {
  mode: "cpui" | "x" | "n";
  title: string;
  gridClass: string;
  charts: Chart[];
};

const GROUPS: ModeGroup[] = [
  {
    mode: "cpui",
    title: "Nax CPUI-X vs Rust CPUI",
    gridClass: "grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2",
    charts: [
      {
        id: "cpui-compile",
        title: "编译时间",
        unit: "秒",
        better: "越低越好",
        rows: [
          { name: "Nax", value: 1.0, label: "1.0 s" },
          { name: "Rust", value: 39.8, label: "39.8 s" },
        ],
      },
      {
        id: "cpui-fps",
        title: "运行帧率",
        unit: "FPS",
        better: "越高越好",
        rows: [
          { name: "Nax", value: 20200, label: "20,200 FPS" },
          { name: "Rust", value: 4340, label: "4,340 FPS" },
        ],
      },
      {
        id: "cpui-size",
        title: "程序体积",
        unit: "MB",
        better: "越低越好",
        rows: [
          { name: "Nax", value: 2.8, label: "2.8 MB" },
          { name: "Rust", value: 3.4, label: "3.4 MB" },
        ],
      },
      {
        id: "cpui-memory",
        title: "内存占用",
        unit: "MB",
        better: "越低越好",
        rows: [
          { name: "Nax", value: 15.4, label: "15.4 MB" },
          { name: "Rust", value: 17.4, label: "17.4 MB" },
        ],
      },
    ],
  },
  {
    mode: "x",
    title: "X 模式",
    gridClass: "grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2",
    charts: [
      {
        id: "pi",
        title: "计算 10 亿次 π（SIMD）",
        unit: "毫秒",
        better: "越低越好",
        rows: [
          { name: "Nax SIMD", value: 139.3, label: "139 ms" },
          { name: "C SIMD", value: 203.7, label: "204 ms" },
          { name: "Rust SIMD", value: 216.1, label: "216 ms" },
          { name: "Go", value: 294.8, label: "295 ms" },
        ],
      },
      {
        id: "fib",
        title: "Fibonacci(45)",
        unit: "毫秒",
        better: "越低越好",
        rows: [
          { name: "Nax", value: 482.1, label: "482 ms" },
          { name: "Rust", value: 538.8, label: "539 ms" },
          { name: "C", value: 551.8, label: "552 ms" },
          { name: "Go", value: 824.6, label: "825 ms" },
        ],
      },
    ],
  },
  {
    mode: "n",
    title: "N 模式",
    gridClass: "grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2",
    charts: [
      {
        id: "http",
        title: "HTTP 服务",
        unit: "每秒请求数",
        better: "越高越好",
        rows: [
          { name: "Nax", value: 104000, label: "104,000 req/s" },
          { name: "Go", value: 90000, label: "90,000 req/s" },
          { name: "Node.js", value: 66000, label: "66,000 req/s" },
        ],
      },
      {
        id: "coroutine-time",
        title: "100 万协程：创建耗时",
        unit: "毫秒",
        better: "越低越好",
        rows: [
          { name: "Nax", value: 559, label: "559 ms" },
          { name: "Go", value: 1035, label: "1,035 ms" },
        ],
      },
      {
        id: "coroutine-memory",
        title: "100 万协程：内存峰值",
        unit: "MB",
        better: "越低越好",
        rows: [
          { name: "Nax", value: 969, label: "969 MB" },
          { name: "Go", value: 2580, label: "2,580 MB" },
        ],
      },
      {
        id: "ffi",
        title: "1 亿次 C 函数调用（sqrt）",
        unit: "毫秒",
        better: "越低越好",
        rows: [
          { name: "Nax", value: 73, label: "73 ms" },
          { name: "Go", value: 2178, label: "2,178 ms" },
        ],
      },
    ],
  },
];

function BarChart({ chart }: { chart: Chart }) {
  const max = Math.max(...chart.rows.map((r) => r.value));
  return (
    <figure aria-labelledby={`bench-${chart.id}`} className="relative border-t border-[#FAFAF8]/15 pt-5">
      <figcaption>
        <h4 id={`bench-${chart.id}`} className="text-[15px] font-medium text-[#FAFAF8]">
          {chart.title}
        </h4>
      </figcaption>

      <div aria-hidden="true" className="mt-6 space-y-3.5">
        {chart.rows.map((row) => {
          const isNax = row.name.startsWith("Nax");
          return (
            <div key={row.name} className="grid grid-cols-[4.75rem_minmax(0,1fr)_6.25rem] items-center gap-3">
              <span className={`text-[12.5px] ${isNax ? "font-semibold text-[#FAFAF8]" : "text-[#FAFAF8]/50"}`}>
                {row.name}
              </span>
              <div className="h-2.5 min-w-0 bg-[#FAFAF8]/[0.05]">
                <div
                  title={`${row.name}: ${row.label}`}
                  className={`h-full min-w-[3px] ${isNax ? "bg-nax-red" : "bg-[#FAFAF8]/25"}`}
                  style={{ width: `${(row.value / max) * 100}%` }}
                />
              </div>
              <span
                className={`whitespace-nowrap text-right font-mono text-[12px] tabular-nums ${
                  isNax ? "font-medium text-[#FAFAF8]" : "text-[#FAFAF8]/50"
                }`}
              >
                {row.label}
              </span>
            </div>
          );
        })}
      </div>

      <div className="sr-only">
        <table>
          <caption>
            {chart.title}（{chart.unit}，{chart.better}）
          </caption>
          <thead>
            <tr>
              <th scope="col">语言</th>
              <th scope="col">结果</th>
            </tr>
          </thead>
          <tbody>
            {chart.rows.map((row) => (
              <tr key={row.name}>
                <th scope="row">{row.name}</th>
                <td>{row.label}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

export function Benchmarks() {
  return (
    <div className="space-y-16">
      {GROUPS.map((group) => (
        <div key={group.mode}>
          <h3 className="border-t-2 border-[#FAFAF8]/85 pt-5 text-[18px] font-medium text-[#FAFAF8]">
            {group.title}
          </h3>

          <div className={`mt-8 grid ${group.gridClass}`}>
            {group.charts.map((chart) => (
              <BarChart key={chart.id} chart={chart} />
            ))}
          </div>
        </div>
      ))}

      <p className="border-t border-[#FAFAF8]/[0.12] pt-5 text-[13px] leading-[1.9] text-[#FAFAF8]/50">
        测试环境：Apple M4。数据来源：
        <a
          href="https://github.com/weiwenhao/cpui-x/tree/main/benchmark"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#FAFAF8]/80 underline underline-offset-4 transition-colors hover:text-nax-red"
        >
          CPUI-X
        </a>
        、
        <a
          href="https://github.com/nature-lang/benchmark"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#FAFAF8]/80 underline underline-offset-4 transition-colors hover:text-nax-red"
        >
          benchmark
        </a>
        。
      </p>
    </div>
  );
}
