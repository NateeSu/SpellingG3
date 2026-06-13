import type { ComponentChildren } from "preact";
import type { Page } from "../types";

interface LayoutProps {
  page: Page;
  onNavigate: (page: Page) => void;
  children: ComponentChildren;
}

const navItems: { page: Page; label: string; icon: string }[] = [
  { page: "home", label: "หน้าหลัก", icon: "🏡" },
  { page: "chapters", label: "เลือกบท", icon: "📚" },
  { page: "tricky", label: "คำที่ต้องฝึก", icon: "🌱" },
  { page: "dashboard", label: "สรุปผล", icon: "📊" }
];

export function Layout({ page, onNavigate, children }: LayoutProps) {
  return (
    <div class="app-shell">
      <header class="topbar">
        <button class="brand" type="button" onClick={() => onNavigate("home")}>
          <span class="brand-mark" aria-hidden="true">🌻</span>
          <span>
            <strong>สวนคำศัพท์</strong>
            <small>Spelling Garden</small>
            <span class="creator-credit">♡ สร้างแอพโดย พ่อน้องเปรม</span>
          </span>
        </button>
        <div class="top-reward" aria-label="เป้าหมายการเรียน">
          <span aria-hidden="true">⭐</span>
          <span>เก่งขึ้นทีละคำ</span>
        </div>
      </header>

      <main class="main-content">{children}</main>

      <nav class="bottom-nav" aria-label="เมนูหลัก">
        {navItems.map((item) => (
          <button
            type="button"
            class={page === item.page ? "active" : ""}
            onClick={() => onNavigate(item.page)}
          >
            <span aria-hidden="true">{item.icon}</span>
            <small>{item.label}</small>
          </button>
        ))}
      </nav>
    </div>
  );
}
