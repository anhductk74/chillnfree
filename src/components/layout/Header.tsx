"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { Container } from "./Container";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Discover", href: "/discover" },
  { label: "Categories", href: "/categories" },
  { label: "Latest Updates", href: "/discover?sort=latest" },
];

export function Header() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  function toggleTheme() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = query.trim();
    if (value) router.push(`/search?q=${encodeURIComponent(value)}`);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="font-heading text-xl font-semibold tracking-tight text-primary"
          aria-label="ChillNFreeStory home"
        >
          ChillN<span className="text-accent">Free</span>Story
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-foreground transition-colors hover:text-accent"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          {searchOpen ? (
            <form onSubmit={submitSearch} className="hidden sm:flex">
              <label className="sr-only" htmlFor="header-search">
                Search stories
              </label>
              <input
                id="header-search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search stories"
                className="h-10 w-44 rounded-l-md border border-border bg-background px-3 text-sm outline-none focus:border-accent lg:w-56"
              />
              <button
                type="submit"
                className="h-10 rounded-r-md border border-l-0 border-border px-3 text-muted hover:text-foreground"
                aria-label="Submit search"
              >
                <Search size={18} aria-hidden="true" />
              </button>
            </form>
          ) : (
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-md text-muted hover:bg-background-secondary hover:text-foreground"
              aria-label="Open search"
              onClick={() => setSearchOpen(true)}
            >
              <Search size={19} aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            onClick={toggleTheme}
            className="grid h-10 w-10 place-items-center rounded-md text-muted hover:bg-background-secondary hover:text-foreground"
            aria-label="Switch color mode"
          >
            <Sun className="hidden dark:block" size={19} aria-hidden="true" />
            <Moon className="block dark:hidden" size={19} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-md text-muted md:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
          </button>
        </div>
      </Container>

      {mobileOpen && (
        <nav className="border-t border-border bg-background md:hidden" aria-label="Mobile navigation">
          <Container className="flex flex-col py-3">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-border py-3 text-sm font-medium last:border-0"
              >
                {item.label}
              </Link>
            ))}
          </Container>
        </nav>
      )}
    </header>
  );
}
