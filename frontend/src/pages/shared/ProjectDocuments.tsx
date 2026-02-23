import React, { useState, useMemo } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Download, FileText, Calendar, User, Building2, Search, ChevronLeft, ChevronRight, FolderOpen, Filter } from 'lucide-react';
import { useAppSelector } from '@/store/hooks';
import { Project } from '@/pages/shared/data/mockProjects';
import { mockProjectDocuments, ProjectDocument } from '@/pages/shared/data/mockProjectDocuments';

const ITEMS_PER_PAGE = 10;

const FILE_TYPE_COLORS: Record<string, { dark: string; light: string }> = {
  pdf: { dark: 'bg-red-500/15 text-red-400 border-red-500/30', light: 'bg-red-50 text-red-700 border-red-200' },
  excel: { dark: 'bg-green-500/15 text-green-400 border-green-500/30', light: 'bg-green-50 text-green-700 border-green-200' },
  word: { dark: 'bg-blue-500/15 text-blue-400 border-blue-500/30', light: 'bg-blue-50 text-blue-700 border-blue-200' },
};

const ProjectDocumentsContent: React.FC = () => {
  const { isDark } = useAppSelector((s) => s.theme);
  const { projectId } = useParams<{ projectId: string }>();
  const location = useLocation();
  const navigate = useNavigate();

  const project = location.state?.project as Project | undefined;
  const documents = (projectId && mockProjectDocuments[projectId]) || [];

  // ── State ──────────────────────────────────────────────────────────────
  const [activeDept, setActiveDept] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // ── Derived data ───────────────────────────────────────────────────────
  const groupedByDepartment = useMemo(() => {
    return documents.reduce((acc, doc) => {
      if (!acc[doc.department]) acc[doc.department] = [];
      acc[doc.department].push(doc);
      return acc;
    }, {} as Record<string, ProjectDocument[]>);
  }, [documents]);

  const departments = useMemo(() => Object.keys(groupedByDepartment).sort(), [groupedByDepartment]);

  // Filter by dept + search
  const filteredDocs = useMemo(() => {
    let docs = activeDept === 'all' ? documents : (groupedByDepartment[activeDept] || []);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      docs = docs.filter(d =>
        d.name.toLowerCase().includes(q) ||
        d.uploadedBy.toLowerCase().includes(q) ||
        d.fileType.toLowerCase().includes(q)
      );
    }
    return docs;
  }, [activeDept, searchQuery, documents, groupedByDepartment]);

  // Pagination
  const totalPages = Math.max(1, Math.ceil(filteredDocs.length / ITEMS_PER_PAGE));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const paginatedDocs = filteredDocs.slice((safeCurrentPage - 1) * ITEMS_PER_PAGE, safeCurrentPage * ITEMS_PER_PAGE);

  // Reset page when filters change
  const handleDeptChange = (dept: string) => { setActiveDept(dept); setCurrentPage(1); };
  const handleSearchChange = (val: string) => { setSearchQuery(val); setCurrentPage(1); };

  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

  const getTypeColor = (fileType: string) => FILE_TYPE_COLORS[fileType.toLowerCase()] || FILE_TYPE_COLORS['pdf'];

  // ── Styles ─────────────────────────────────────────────────────────────
  const statCard = `rounded-xl p-4 ${isDark ? 'bg-gray-800/60 border border-gray-700/60' : 'bg-white border border-gray-100 shadow-sm'}`;

  return (
    <div className="min-h-screen">
      <div className="px-6 py-6 sm:px-8">

        {/* ── Header ──────────────────────────────────────────────────── */}
        <div className="mb-6">
          <button
            onClick={() => navigate(-1)}
            className={`flex items-center gap-2 mb-4 text-sm font-medium transition-colors ${isDark ? 'text-indigo-400 hover:text-indigo-300' : 'text-indigo-600 hover:text-indigo-700'}`}
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          <h1 className={`text-2xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {project?.name || 'Project'} — Documents
          </h1>
          <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            {documents.length} documents across {departments.length} departments
          </p>
        </div>

        {/* ── Stats Row ───────────────────────────────────────────────── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className={statCard}>
            <p className={`text-xs font-medium uppercase tracking-wide mb-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Total Files</p>
            <p className={`text-2xl font-bold ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`}>{documents.length}</p>
          </div>
          <div className={statCard}>
            <p className={`text-xs font-medium uppercase tracking-wide mb-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Departments</p>
            <p className={`text-2xl font-bold ${isDark ? 'text-purple-400' : 'text-purple-600'}`}>{departments.length}</p>
          </div>
          <div className={statCard}>
            <p className={`text-xs font-medium uppercase tracking-wide mb-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Total Size</p>
            <p className={`text-2xl font-bold ${isDark ? 'text-green-400' : 'text-green-600'}`}>
              {documents.reduce((s, d) => s + parseFloat(d.fileSize), 0).toFixed(1)} MB
            </p>
          </div>
          <div className={statCard}>
            <p className={`text-xs font-medium uppercase tracking-wide mb-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Showing</p>
            <p className={`text-2xl font-bold ${isDark ? 'text-yellow-400' : 'text-yellow-600'}`}>{filteredDocs.length}</p>
          </div>
        </div>

        {/* ── Main Layout: Dept sidebar + File list ───────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

          {/* ── Left: Department Sidebar ──────────────────────────────── */}
          <div className={`lg:col-span-1 rounded-xl border p-4 h-fit ${isDark ? 'bg-gray-900/60 border-gray-800' : 'bg-white border-gray-200 shadow-sm'}`}>
            <div className="flex items-center gap-2 mb-4">
              <Filter className={`h-4 w-4 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
              <h3 className={`text-sm font-semibold uppercase tracking-wide ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Departments</h3>
            </div>

            <div className="space-y-1">
              {/* All departments */}
              <button
                onClick={() => handleDeptChange('all')}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${activeDept === 'all'
                  ? isDark ? 'bg-indigo-500/15 text-indigo-400 border border-indigo-500/30' : 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                  : isDark ? 'text-gray-300 hover:bg-gray-800' : 'text-gray-700 hover:bg-gray-50'
                  }`}
              >
                <div className="flex items-center gap-2.5">
                  <FolderOpen className="h-4 w-4" />
                  <span>All Departments</span>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${activeDept === 'all'
                  ? isDark ? 'bg-indigo-500/20 text-indigo-400' : 'bg-indigo-100 text-indigo-700'
                  : isDark ? 'bg-gray-700 text-gray-400' : 'bg-gray-100 text-gray-500'
                  }`}>
                  {documents.length}
                </span>
              </button>

              {/* Divider */}
              <div className={`my-2 h-px ${isDark ? 'bg-gray-800' : 'bg-gray-100'}`} />

              {/* Individual departments */}
              {departments.map(dept => {
                const count = groupedByDepartment[dept].length;
                const isActive = activeDept === dept;
                return (
                  <button
                    key={dept}
                    onClick={() => handleDeptChange(dept)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${isActive
                      ? isDark ? 'bg-indigo-500/15 text-indigo-400 border border-indigo-500/30' : 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                      : isDark ? 'text-gray-300 hover:bg-gray-800' : 'text-gray-700 hover:bg-gray-50'
                      }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Building2 className="h-4 w-4 shrink-0" />
                      <span className="truncate">{dept}</span>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-semibold shrink-0 ml-2 ${isActive
                      ? isDark ? 'bg-indigo-500/20 text-indigo-400' : 'bg-indigo-100 text-indigo-700'
                      : isDark ? 'bg-gray-700 text-gray-400' : 'bg-gray-100 text-gray-500'
                      }`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── Right: File List ──────────────────────────────────────── */}
          <div className="lg:col-span-3 space-y-4">

            {/* Search + Info bar */}
            <div className={`flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-4 rounded-xl border ${isDark ? 'bg-gray-900/60 border-gray-800' : 'bg-white border-gray-200 shadow-sm'}`}>
              <div className="relative flex-1 max-w-md">
                <Search className={`absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                <input
                  type="text"
                  placeholder="Search files by name, uploader, type..."
                  value={searchQuery}
                  onChange={e => handleSearchChange(e.target.value)}
                  className={`w-full pl-9 pr-4 py-2.5 rounded-lg text-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/50 ${isDark
                    ? 'bg-gray-800 border border-gray-700 text-gray-100 placeholder-gray-500'
                    : 'bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400'
                    }`}
                />
              </div>
              <p className={`text-sm shrink-0 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                {filteredDocs.length} file{filteredDocs.length !== 1 ? 's' : ''}
                {activeDept !== 'all' && <span> in <strong className={isDark ? 'text-gray-200' : 'text-gray-700'}>{activeDept}</strong></span>}
              </p>
            </div>

            {/* File rows */}
            {paginatedDocs.length > 0 ? (
              <div className={`rounded-xl border overflow-hidden ${isDark ? 'border-gray-800' : 'border-gray-200 shadow-sm'}`}>
                {/* Table header */}
                <div className={`grid grid-cols-12 gap-3 px-5 py-3 text-xs font-semibold uppercase tracking-wider ${isDark ? 'bg-gray-800/80 text-gray-400 border-b border-gray-700' : 'bg-gray-50 text-gray-500 border-b border-gray-200'}`}>
                  <div className="col-span-5">File Name</div>
                  <div className="col-span-2 hidden md:block">Department</div>
                  <div className="col-span-2 hidden md:block">Uploaded</div>
                  <div className="col-span-1 hidden md:block">Size</div>
                  <div className="col-span-1 hidden md:block">Version</div>
                  <div className="col-span-1 text-right">Action</div>
                </div>

                {/* File rows */}
                {paginatedDocs.map((doc, idx) => {
                  const typeColor = getTypeColor(doc.fileType);
                  return (
                    <div
                      key={doc.id}
                      className={`grid grid-cols-12 gap-3 items-center px-5 py-4 transition-colors ${isDark
                        ? `bg-gray-900/40 hover:bg-gray-800/60 ${idx < paginatedDocs.length - 1 ? 'border-b border-gray-800/60' : ''}`
                        : `bg-white hover:bg-gray-50/80 ${idx < paginatedDocs.length - 1 ? 'border-b border-gray-100' : ''}`
                        }`}
                    >
                      {/* File name + type badge */}
                      <div className="col-span-5 flex items-center gap-3 min-w-0">
                        <div className="shrink-0">
                          <FileText className={`w-5 h-5 ${doc.fileType.toLowerCase() === 'pdf' ? 'text-red-500' : doc.fileType.toLowerCase() === 'excel' ? 'text-green-500' : 'text-blue-500'}`} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className={`text-sm font-medium truncate ${isDark ? 'text-white' : 'text-gray-900'}`}>{doc.name}</p>
                          <div className="flex items-center gap-2 mt-1 md:hidden">
                            <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{doc.department}</span>
                          </div>
                        </div>
                        <span className={`shrink-0 px-2 py-0.5 rounded text-xs font-semibold border ${isDark ? typeColor.dark : typeColor.light}`}>
                          {doc.fileType}
                        </span>
                      </div>

                      {/* Department */}
                      <div className="col-span-2 hidden md:block">
                        <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{doc.department}</span>
                      </div>

                      {/* Upload info */}
                      <div className="col-span-2 hidden md:block">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <Calendar className={`w-3 h-3 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                          <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{formatDate(doc.sharedDate)}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <User className={`w-3 h-3 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                          <span className={`text-xs truncate ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{doc.uploadedBy}</span>
                        </div>
                      </div>

                      {/* Size */}
                      <div className="col-span-1 hidden md:block">
                        <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{doc.fileSize}</span>
                      </div>

                      {/* Version */}
                      <div className="col-span-1 hidden md:block">
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${isDark ? 'bg-indigo-500/10 text-indigo-400' : 'bg-indigo-50 text-indigo-700'}`}>
                          {doc.version}
                        </span>
                      </div>

                      {/* Download */}
                      <div className="col-span-1 text-right">
                        <button
                          className={`p-2 rounded-lg transition-colors ${isDark ? 'hover:bg-gray-700 text-gray-400 hover:text-white' : 'hover:bg-gray-100 text-gray-500 hover:text-gray-700'}`}
                          title="Download"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className={`flex flex-col items-center justify-center py-16 rounded-xl ${isDark ? 'bg-gray-900/40 border border-gray-800' : 'bg-gray-50 border border-gray-200'}`}>
                <FileText className={`w-10 h-10 mb-3 ${isDark ? 'text-gray-600' : 'text-gray-400'}`} />
                <p className={`text-base font-medium mb-1 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>No documents found</p>
                <p className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                  {searchQuery ? 'Try adjusting your search query' : 'No documents have been shared for this project yet'}
                </p>
              </div>
            )}

            {/* ── Pagination ─────────────────────────────────────────────── */}
            {totalPages > 1 && (
              <div className={`flex items-center justify-between px-4 py-3 rounded-xl border ${isDark ? 'bg-gray-900/60 border-gray-800' : 'bg-white border-gray-200 shadow-sm'}`}>
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                  Page {safeCurrentPage} of {totalPages}
                  <span className="hidden sm:inline"> · Showing {(safeCurrentPage - 1) * ITEMS_PER_PAGE + 1}–{Math.min(safeCurrentPage * ITEMS_PER_PAGE, filteredDocs.length)} of {filteredDocs.length}</span>
                </p>

                <div className="flex items-center gap-1.5">
                  <button
                    disabled={safeCurrentPage <= 1}
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    className={`p-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-30 disabled:cursor-not-allowed ${isDark ? 'hover:bg-gray-800 text-gray-300' : 'hover:bg-gray-100 text-gray-700'}`}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>

                  {/* Page number buttons — show up to 5 pages */}
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let page: number;
                    if (totalPages <= 5) {
                      page = i + 1;
                    } else if (safeCurrentPage <= 3) {
                      page = i + 1;
                    } else if (safeCurrentPage >= totalPages - 2) {
                      page = totalPages - 4 + i;
                    } else {
                      page = safeCurrentPage - 2 + i;
                    }
                    return (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${page === safeCurrentPage
                          ? 'bg-indigo-600 text-white'
                          : isDark ? 'text-gray-300 hover:bg-gray-800' : 'text-gray-700 hover:bg-gray-100'
                          }`}
                      >
                        {page}
                      </button>
                    );
                  })}

                  <button
                    disabled={safeCurrentPage >= totalPages}
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    className={`p-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-30 disabled:cursor-not-allowed ${isDark ? 'hover:bg-gray-800 text-gray-300' : 'hover:bg-gray-100 text-gray-700'}`}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const ProjectDocuments: React.FC = () => <ProjectDocumentsContent />;

export default ProjectDocuments;
