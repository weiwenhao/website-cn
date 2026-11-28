import { Benchmarks } from "@/components/features/home/bench";
import { Hero } from "@/components/features/home/hero";
import {
  Features,
  Pillars,
  ProjectList,
  SectionHead,
  Sponsors,
  UseCases,
} from "@/components/features/home/sections";

export default function Home() {
  return (
    <div className="overflow-x-clip bg-[#FAFAF8] text-[#252524]">
      <Hero />

      {/* 01 设计理念与双运行模式：延续首屏右侧红块并衔接下方深墨基准测试 */}
      <section className="bg-[#D93A36] py-20 text-[#FAFAF8] lg:py-28">
        <div className="container mx-auto px-4 sm:px-6">
          <SectionHead index="01" title="为什么选择 Nax?" tone="red" />
          <div className="mt-14">
            <Pillars />
          </div>
        </div>
      </section>

      {/* 02 基准测试：唯一高反差深墨黑带 */}
      <section className="bg-[#0E0E10] py-20 text-[#FAFAF8] lg:py-28">
        <div className="container mx-auto px-4 sm:px-6">
          <SectionHead
            index="02"
            title="基准测试"
            lead="与 Go、Rust、Node.js 在同一环境下对比。Nax 以红色标出，数值轴均从零开始。"
            tone="ink"
          />
          <div className="mt-14">
            <Benchmarks />
          </div>
        </div>
      </section>

      {/* 03 语言特性：无边框浅纸 Bento 卡片 */}
      <section className="bg-[#F0F0EE] py-20 lg:py-28">
        <div className="container mx-auto px-4 sm:px-6">
          <SectionHead index="03" title="语言特性" />
          <div className="mt-14">
            <Features />
          </div>
        </div>
      </section>

      {/* 04 应用场景与项目索引清单 */}
      <section className="bg-[#FAFAF8] py-20 lg:py-28">
        <div className="container mx-auto px-4 sm:px-6">
          <SectionHead index="04" title="应用场景" />
          <div className="mt-14">
            <UseCases />
          </div>
          <div className="mt-20">
            <ProjectList />
          </div>
        </div>
      </section>

      {/* 05 赞助商 */}
      <section className="bg-[#F0F0EE] py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <SectionHead index="05" title="赞助商" />
          <div className="mt-12">
            <Sponsors />
          </div>
        </div>
      </section>
    </div>
  );
}
