import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import { PublicRoute } from './PublicRoute';
import { PrivateRoute } from './PrivateRoute';
import { RoleBasedRoute } from './RoleBasedRoute';
import { MainLayout } from '@/components/layout/MainLayout';

// Auth
import { Login } from '@/pages/Login';
import { NotFound } from '@/pages/NotFound';
import { Unauthorized } from '@/pages/Unauthorized';

// Super Admin
import {
  SuperAdminDashboard,
  OrganizationOverview,
  AllProjects,
  Analytics,
  UserManagement,
  OrgSettings,
  ViewReports,
  ViewBills,
  AddNewUser,
  ManageProjects,
  ActiveProjects,
  InactiveProjects,
  ProjectDocuments,
} from '@/pages/admin';

// Project Lead
import {
  ProjectLeadDashboard,
  ProjectOverview,
  WorkflowManagement,
  TaskManagement,
  DocumentManagement,
  ComplianceDashboard,
  AssignTask,
  Team,
} from '@/pages/lead';

// Team Member
import {
  TeamMemberDashboard,
  MyTasks,
  TaskReports,
} from '@/pages/member';

// Shared
import { ProfileSettings, Notifications, HelpSupport, Support } from '@/pages/shared';

// Workflow detail
import {
  WorkflowDetail,
  AimStage,
  RequirementsStage,
  AssemblyCheckups,
  PostAssembly,
  Functionality,
  Documentation,
  AdditionalChecks,
  Completion,
} from '@/pages/workflow';

// Task detail
import { TaskDetail, EditTask, Comments, Attachments, History, Subtasks } from '@/pages/task';

// Document detail
import {
  UploadDocument,
  DocumentDetail,
  DocumentViewer,
  AiInsights,
  VersionHistory,
  UniversalDocs,
  ConfidentialFiles,
} from '@/pages/documents';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* MainLayout wraps every page — Header always visible, Sidebar conditional */}
      <Route element={<MainLayout />}>

        {/* ── Public ────────────────────────────────────────────────────── */}
        <Route element={<PublicRoute />}>
          <Route path="/login" element={<Login />} />
        </Route>

        {/* ── Super Admin (/admin) ──────────────────────────────────────── */}
        <Route element={<RoleBasedRoute allowedRoles={['super_admin']} />}>
          <Route path="/admin/dashboard" element={<SuperAdminDashboard />} />
          <Route path="/admin/overview" element={<OrganizationOverview />} />
          <Route path="/admin/projects" element={<AllProjects />} />
          <Route path="/admin/projects/manage" element={<ManageProjects />} />
          <Route path="/admin/docs/active" element={<ActiveProjects />} />
          <Route path="/admin/docs/inactive" element={<InactiveProjects />} />
          <Route path="/admin/project-documents/:projectId" element={<ProjectDocuments />} />
          <Route path="/admin/analytics" element={<Analytics />} />
          <Route path="/admin/reports" element={<ViewReports />} />
          <Route path="/admin/bills" element={<ViewBills />} />
          <Route path="/admin/users" element={<UserManagement />} />
          <Route path="/admin/users/new" element={<AddNewUser />} />
          <Route path="/admin/settings" element={<OrgSettings />} />
        </Route>

        {/* ── Project Lead (/lead) ──────────────────────────────────────── */}
        <Route element={<RoleBasedRoute allowedRoles={['project_lead']} />}>
          <Route path="/lead/dashboard" element={<ProjectLeadDashboard />} />
          <Route path="/lead/overview" element={<ProjectOverview />} />
          <Route path="/lead/workflow" element={<WorkflowManagement />} />
          <Route path="/lead/tasks" element={<TaskManagement />} />
          <Route path="/lead/documents" element={<DocumentManagement />} />
          <Route path="/lead/team" element={<Team />} />
          <Route path="/lead/reports" element={<ViewReports />} />
          <Route path="/lead/compliance" element={<ComplianceDashboard />} />
          <Route path="/lead/active-docs" element={<ActiveProjects />} />
          <Route path="/lead/universal-docs" element={<UniversalDocs />} />
          <Route path="/lead/assign-task" element={<AssignTask />} />
          <Route path="/lead/project-documents/:projectId" element={<ProjectDocuments />} />
          <Route path="/lead/support" element={<Support />} />
        </Route>

        {/* ── Team Member (/member) ─────────────────────────────────────── */}
        <Route element={<RoleBasedRoute allowedRoles={['team_member']} />}>
          <Route path="/member/active-docs" element={<ActiveProjects />} />
          <Route path="/member/tasks" element={<MyTasks />} />
          <Route path="/member/universal-docs" element={<UniversalDocs />} />
          <Route path="/member/task-reports" element={<TaskReports />} />
          <Route path="/member/support" element={<Support />} />
          <Route path="/member/project-documents/:projectId" element={<ProjectDocuments />} />
          <Route path="/member/dashboard" element={<TeamMemberDashboard />} />
        </Route>

        {/* ── Shared (all authenticated) ────────────────────────────────── */}
        <Route element={<PrivateRoute />}>
          <Route path="/profile" element={<ProfileSettings />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/help" element={<HelpSupport />} />
          <Route path="/support" element={<Support />} />
        </Route>

        {/* ── Workflow detail (Project Lead & Team Member) ───────────────── */}
        <Route element={<RoleBasedRoute allowedRoles={['project_lead', 'team_member']} />}>
          <Route path="/workflow/:id" element={<WorkflowDetail />} />
          <Route path="/workflow/:id/aim" element={<AimStage />} />
          <Route path="/workflow/:id/requirements" element={<RequirementsStage />} />
          <Route path="/workflow/:id/assembly" element={<AssemblyCheckups />} />
          <Route path="/workflow/:id/post-assembly" element={<PostAssembly />} />
          <Route path="/workflow/:id/functionality" element={<Functionality />} />
          <Route path="/workflow/:id/documentation" element={<Documentation />} />
          <Route path="/workflow/:id/additional" element={<AdditionalChecks />} />
          <Route path="/workflow/:id/completion" element={<Completion />} />
        </Route>

        {/* ── Task detail (Project Lead & Team Member) ───────────────────── */}
        <Route element={<RoleBasedRoute allowedRoles={['project_lead', 'team_member']} />}>
          <Route path="/task/:id" element={<TaskDetail />} />
          <Route path="/task/:id/edit" element={<EditTask />} />
          <Route path="/task/:id/comments" element={<Comments />} />
          <Route path="/task/:id/attachments" element={<Attachments />} />
          <Route path="/task/:id/history" element={<History />} />
          <Route path="/task/:id/subtasks" element={<Subtasks />} />
        </Route>

        {/* ── Document pages (Super Admin & Project Lead) ────────────────── */}
        <Route element={<RoleBasedRoute allowedRoles={['super_admin', 'project_lead']} />}>
          <Route path="/documents/upload" element={<UploadDocument />} />
          <Route path="/documents/universal" element={<UniversalDocs />} />
          <Route path="/documents/confidential" element={<ConfidentialFiles />} />
          <Route path="/documents/:id" element={<DocumentDetail />} />
          <Route path="/documents/:id/viewer" element={<DocumentViewer />} />
          <Route path="/documents/:id/ai-insights" element={<AiInsights />} />
          <Route path="/documents/:id/versions" element={<VersionHistory />} />
        </Route>

        {/* ── Misc ──────────────────────────────────────────────────────── */}
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<NotFound />} />

      </Route>{/* end MainLayout */}
    </Routes>
  );
};
