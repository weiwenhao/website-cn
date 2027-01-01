"use client"

import * as React from "react"
import Link from "next/link"

import { cn } from "@/lib/utils"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"

export function LandingNav() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <Link href="/docs/get-started" legacyBehavior passHref>
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              安装
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>文档</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[540px]">
              <ListItem title="快速开始" href="/docs/get-started">
                安装与入门指南
              </ListItem>

              <ListItem title="X Syntax" href="/docs/x-syntax">
                X 模式语法
              </ListItem>

              <ListItem title="N Syntax" href="/docs/syntax">
                N 模式语法
              </ListItem>

              <ListItem
                title="Std Library"
                href="/stds"
              >
                标准库文档
              </ListItem>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <Link href="/docs/contribute" legacyBehavior passHref>
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              贡献指南
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <Link href="/news" legacyBehavior passHref>
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              新闻
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <Link href="/blog" legacyBehavior passHref>
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              博客
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>
            项目列表
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
              <ListItem
                title="Nacoo"
                href="https://github.com/weiwenhao/nacoo"
                target="_blank"
                rel="noopener noreferrer"
              >
                基于 CPUI-X 的 macOS 原生启动器，程序体积 3.7 MB
              </ListItem>
              <ListItem
                title="CPUI-X"
                href="https://github.com/weiwenhao/cpui-x"
                target="_blank"
                rel="noopener noreferrer"
              >
                纯 CPU 绘制的跨平台原生桌面 UI 库，平均 20,200 FPS
              </ListItem>
              <ListItem
                title="NaxUI"
                href="https://github.com/wzzc-dev/naxui"
                target="_blank"
                rel="noopener noreferrer"
              >
                原生 GPU 绘制的声明式 UI 框架，支持桌面与 Web
              </ListItem>
              <ListItem
                title="Dbdriver"
                href="https://github.com/weiwenhao/dbdriver"
                target="_blank"
                rel="noopener noreferrer"
              >
                MySQL / PostgreSQL / Redis 数据库驱动
              </ListItem>
              <ListItem
                title="API Framework"
                href="https://github.com/weiwenhao/emoji-api"
                target="_blank"
                rel="noopener noreferrer"
              >
                RESTful API 示例，亦可作为 API 框架使用
              </ListItem>
              <ListItem
                title="Llama.n"
                href="https://github.com/weiwenhao/llama.n"
                target="_blank"
                rel="noopener noreferrer"
              >
                Llama 2 模型推理实现
              </ListItem>
              <ListItem
                title="Tetris Game"
                href="https://github.com/weiwenhao/tetris"
                target="_blank"
                rel="noopener noreferrer"
              >
                俄罗斯方块游戏，适用于 macOS
              </ListItem>
              <ListItem
                title="Playground Server"
                href="https://github.com/weiwenhao/playground"
                target="_blank"
                rel="noopener noreferrer"
              >
                Playground 服务端 API 实现
              </ListItem>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <Link href="/playground" legacyBehavior passHref>
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              Playground
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, href, ...props }, ref) => {
  const linkClassName = cn(
    "block select-none space-y-1 rounded-none p-3 leading-none no-underline outline-none transition-colors hover:bg-[#F0F0EE] hover:text-[#0E0E10] focus:bg-[#F0F0EE] focus:text-[#0E0E10]",
    className
  )
  const content = (
    <>
      <div className="text-sm font-medium leading-none">{title}</div>
      <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
        {children}
      </p>
    </>
  )
  return (
    <li>
      <NavigationMenuLink asChild>
        {href && href.startsWith("/") ? (
          <Link ref={ref} href={href} className={linkClassName} {...props}>
            {content}
          </Link>
        ) : (
          <a ref={ref} href={href} className={linkClassName} {...props}>
            {content}
          </a>
        )}
      </NavigationMenuLink>
    </li>
  )
})
ListItem.displayName = "ListItem"
