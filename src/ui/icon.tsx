import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  BarChart3,
  BookOpen,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Command,
  Copy,
  CornerDownLeft,
  Download,
  Eye,
  EyeOff,
  FileSpreadsheet,
  FileUp,
  Filter,
  Globe,
  Inbox,
  Info,
  KeyRound,
  LogOut,
  Menu,
  Minus,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Pencil,
  Plus,
  RefreshCw,
  School,
  Search,
  Shield,
  Sun,
  Trash2,
  Upload,
  User,
  Users,
  X,
  type LucideIcon,
} from 'lucide-react'
import { cn } from './cn'

const ICONS = {
  search: Search,
  plus: Plus,
  minus: Minus,
  check: Check,
  close: X,
  chevronDown: ChevronDown,
  chevronUp: ChevronUp,
  chevronEnd: ChevronRight,
  chevronStart: ChevronLeft,
  alert: AlertTriangle,
  info: Info,
  trash: Trash2,
  pencil: Pencil,
  copy: Copy,
  upload: Upload,
  fileUp: FileUp,
  download: Download,
  eye: Eye,
  eyeOff: EyeOff,
  school: School,
  users: Users,
  user: User,
  ledger: BookOpen,
  calendar: Calendar,
  sheet: FileSpreadsheet,
  chart: BarChart3,
  shield: Shield,
  logout: LogOut,
  sun: Sun,
  moon: Moon,
  globe: Globe,
  filter: Filter,
  clock: Clock,
  inbox: Inbox,
  menu: Menu,
  refresh: RefreshCw,
  sort: ArrowUpDown,
  sortAsc: ArrowUp,
  sortDesc: ArrowDown,
  command: Command,
  enter: CornerDownLeft,
  key: KeyRound,
  sidebarCollapse: PanelLeftClose,
  sidebarExpand: PanelLeftOpen,
} as const satisfies Record<string, LucideIcon>

export type IconName = keyof typeof ICONS

interface IconProps {
  name: IconName
  className?: string
  label?: string
  directional?: boolean
}

export function Icon({ name, className, label, directional }: IconProps) {
  const IconComponent = ICONS[name]
  return (
    <IconComponent
      aria-hidden={label ? undefined : true}
      role={label ? 'img' : undefined}
      aria-label={label}
      data-directional={directional ? 'true' : undefined}
      strokeWidth={1.75}
      className={cn('size-[18px] shrink-0', className)}
    />
  )
}
