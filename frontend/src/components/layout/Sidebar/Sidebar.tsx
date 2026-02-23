import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Upload,
  FolderPlus,
  Archive,
  HelpCircle,
  FileText,
  FileX,
  Globe,
  BarChart3,
  Receipt,
  UserPlus,
  Lock,
  ChevronLeft,
  ChevronRight,
  X,
  ClipboardList,
  GitBranch,
  Users,
  ShieldCheck,
  FolderOpen,
  CheckSquare,
  FileBarChart,
} from 'lucide-react';
import { useAppSelector } from '@/store/hooks';
import type { UserRole } from '@/types';

/* ─── Icon map ──────────────────────────────────────────────────────────── */
const ICON_MAP: Record<string, React.ElementType> = {
  layoutDashboard: LayoutDashboard,
  upload: Upload,
  folderPlus: FolderPlus,
  archive: Archive,
  helpCircle: HelpCircle,
  fileText: FileText,
  fileX: FileX,
  globe: Globe,
  barChart3: BarChart3,
  receipt: Receipt,
  userPlus: UserPlus,
  lock: Lock,
  clipboardList: ClipboardList,
  gitBranch: GitBranch,
  users: Users,
  shieldCheck: ShieldCheck,
  folderOpen: FolderOpen,
  checkSquare: CheckSquare,
  fileBarChart: FileBarChart,
};

/* ─── Per-role menu definitions ─────────────────────────────────────────── */
interface MenuItem {
  id: string;
  label: string;
  icon: string;
  href: string;
}

const ADMIN_MENU: MenuItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: 'layoutDashboard', href: '/admin/dashboard' },
  { id: 'upload', label: 'Upload Docs', icon: 'upload', href: '/documents/upload' },
  { id: 'projects', label: 'Create/Manage Projects', icon: 'folderPlus', href: '/admin/projects/manage' },
  { id: 'support', label: 'Support', icon: 'helpCircle', href: '/support' },
  { id: 'activeDocs', label: 'Active Projects', icon: 'fileText', href: '/admin/docs/active' },
  { id: 'inactiveDocs', label: 'Inactive Projects', icon: 'fileX', href: '/admin/docs/inactive' },
  { id: 'universalDocs', label: 'Universal Docs', icon: 'globe', href: '/documents/universal' },
  { id: 'reports', label: 'View Reports', icon: 'barChart3', href: '/admin/reports' },
  { id: 'bills', label: 'View Bills', icon: 'receipt', href: '/admin/bills' },
  { id: 'addUsers', label: 'Add New Users', icon: 'userPlus', href: '/admin/users/new' },
  { id: 'confidential', label: 'Confidential File', icon: 'lock', href: '/documents/confidential' },
];

const LEAD_MENU: MenuItem[] = [
  { id: 'activeDocs', label: 'Active Docs', icon: 'layoutDashboard', href: '/lead/active-docs' },
  { id: 'reports', label: 'View Reports', icon: 'folderOpen', href: '/lead/reports' },
  { id: 'universalDocs', label: 'Universal Docs', icon: 'globe', href: '/lead/universal-docs' },
  { id: 'assignTask', label: 'Assign Task', icon: 'clipboardList', href: '/lead/assign-task' },
  { id: 'team', label: 'Team', icon: 'users', href: '/lead/team' },
  { id: 'support', label: 'Support', icon: 'shieldCheck', href: '/lead/support' },
];

const MEMBER_MENU: MenuItem[] = [
  { id: 'activeDocs', label: 'Active Docs', icon: 'layoutDashboard', href: '/member/active-docs' },
  { id: 'tasks', label: 'My Tasks', icon: 'clipboardList', href: '/member/tasks' },
  { id: 'universalDocs', label: 'Universal Docs', icon: 'globe', href: '/member/universal-docs' },
  { id: 'taskReports', label: 'Task Reports', icon: 'checkSquare', href: '/member/task-reports' },
  { id: 'support', label: 'Support', icon: 'shieldCheck', href: '/member/support' },
];

const ROLE_MENUS: Record<UserRole, MenuItem[]> = {
  super_admin: ADMIN_MENU,
  project_lead: LEAD_MENU,
  team_member: MEMBER_MENU,
};

/* ─── Props ─────────────────────────────────────────────────────────────── */
interface SidebarProps {
  role: UserRole;
  open: boolean;
  onClose: () => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

/* ─── Component ─────────────────────────────────────────────────────────── */
const Sidebar: React.FC<SidebarProps> = ({ role, open, onClose, collapsed, onToggleCollapse }) => {
  const { isDark } = useAppSelector((s) => s.theme);
  const location = useLocation();
  const menuItems = ROLE_MENUS[role] ?? ADMIN_MENU;

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={onClose} aria-hidden="true" />
      )}

      <aside
        className={`
          fixed top-16 left-0 z-40 flex flex-col
          h-[calc(100vh-4rem)]
          transition-all duration-300 ease-in-out
          ${collapsed ? 'w-16' : 'w-64'}
          ${open ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0
          ${isDark ? 'bg-gray-900 border-r border-gray-800' : 'bg-white border-r border-gray-200'}
        `}
        role="navigation"
        aria-label="Main sidebar navigation"
      >
        {/* Collapse toggle row */}
        <div
          className={`flex items-center h-10 border-b ${collapsed ? 'justify-center px-1' : 'justify-end px-3'} ${isDark ? 'border-gray-800' : 'border-gray-200'}`}
        >
          <button
            onClick={() => (window.innerWidth < 1024 ? onClose() : onToggleCollapse())}
            className={`p-1 rounded-md transition-colors ${isDark ? 'hover:bg-gray-800 text-gray-500' : 'hover:bg-gray-100 text-gray-400'}`}
            aria-label={collapsed ? 'Expand' : 'Collapse'}
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
          <button
            onClick={onClose}
            className={`lg:hidden p-1 rounded-md transition-colors ${isDark ? 'hover:bg-gray-800 text-gray-400' : 'hover:bg-gray-100 text-gray-500'}`}
            aria-label="Close sidebar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Menu items */}
        <nav className={`flex-1 overflow-y-auto py-2 space-y-0.5 ${collapsed ? 'px-1' : 'px-2'}`}>
          {menuItems.map((item) => {
            const Icon = ICON_MAP[item.icon] || FileText;
            const isActive = location.pathname === item.href;

            return (
              <NavLink
                key={item.id}
                to={item.href}
                onClick={onClose}
                className={`
                  group flex items-center rounded-md text-[13px] font-medium
                  transition-all duration-150 relative
                  ${collapsed ? 'gap-0 px-2.5 py-2 justify-center' : 'gap-2.5 px-3 py-2'}
                  ${
                    isActive
                      ? isDark
                        ? 'bg-blue-600/90 text-white'
                        : 'bg-blue-50 text-blue-700'
                      : isDark
                        ? 'text-gray-400 hover:bg-gray-800 hover:text-white'
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }
                `}
                aria-current={isActive ? 'page' : undefined}
                title={collapsed ? item.label : undefined}
              >
                {isActive && !collapsed && (
                  <span
                    className={`absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full ${isDark ? 'bg-blue-400' : 'bg-blue-600'}`}
                  />
                )}
                <Icon className="h-[18px] w-[18px] shrink-0" />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </NavLink>
            );
          })}
        </nav>

        {/* Footer */}
        {!collapsed && (
          <div
            className={`px-3 py-2 border-t text-[11px] ${isDark ? 'border-gray-800 text-gray-600' : 'border-gray-200 text-gray-400'}`}
          >
            © 2026 Vyomfix
          </div>
        )}
      </aside>
    </>
  );
};

export default Sidebar;
