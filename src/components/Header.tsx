import { ThemeToggle } from './ThemeToggle'

export function Header() {
  return (
    <header className="header">
      <span className="logo">АвтоСалон</span>
      <ThemeToggle />
    </header>
  )
}
