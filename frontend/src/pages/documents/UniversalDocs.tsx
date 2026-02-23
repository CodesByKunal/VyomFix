import React, { useMemo, useState } from 'react';
import { useAppSelector } from '@/store/hooks';
import { Search, File, Download, Eye, Calendar, HardDrive, FolderOpen } from 'lucide-react';

type Doc = { id: string; title: string; project?: string; uploadedAt: string; sizeKB: number; type: string };

const sampleDocs: Doc[] = [
  { id: 'd1', title: 'Project Charter', project: 'Alpha', uploadedAt: '2025-11-02', sizeKB: 240, type: 'pdf' },
  { id: 'd2', title: 'Design Spec', project: 'Beta', uploadedAt: '2025-10-12', sizeKB: 620, type: 'docx' },
  { id: 'd3', title: 'Invoice-2025-09', project: 'Alpha', uploadedAt: '2025-09-20', sizeKB: 80, type: 'xlsx' },
  { id: 'd4', title: 'Requirements Document', project: 'Gamma', uploadedAt: '2025-12-05', sizeKB: 310, type: 'pdf' },
  { id: 'd5', title: 'Test Plan', project: 'Beta', uploadedAt: '2025-11-18', sizeKB: 150, type: 'docx' },
  { id: 'd6', title: 'Budget Report Q3', project: 'Alpha', uploadedAt: '2025-10-01', sizeKB: 95, type: 'xlsx' },
];

const TYPE_COLORS: Record<string, { dark: string; light: string }> = {
  pdf: { dark: 'bg-red-600/15 text-red-400 border-red-500/30', light: 'bg-red-50 text-red-700 border-red-200' },
  docx: { dark: 'bg-blue-600/15 text-blue-400 border-blue-500/30', light: 'bg-blue-50 text-blue-700 border-blue-200' },
  xlsx: { dark: 'bg-green-600/15 text-green-400 border-green-500/30', light: 'bg-green-50 text-green-700 border-green-200' },
};

const UniversalDocs: React.FC = () => {
  const { isDark } = useAppSelector((s) => s.theme);
  const [query, setQuery] = useState('');
  const docs = useMemo(() => sampleDocs.filter(d => d.title.toLowerCase().includes(query.toLowerCase()) || d.project?.toLowerCase().includes(query.toLowerCase())), [query]);
  const resultCount = docs.length;

  return (
    <div className={`min-h-screen ${isDark ? 'bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950' : 'bg-gradient-to-br from-gray-50 via-white to-gray-50'}`}>
      <div className="w-full px-6 py-12 sm:px-8 lg:px-10">
        {/* Header Section */}
        <div className="mb-10">
          <div className="flex items-center gap-4 mb-4">
            <div className={`p-3 rounded-2xl ${isDark ? 'bg-blue-600/10 border border-blue-600/20' : 'bg-blue-100/50 border border-blue-200'}`}>
              <File className="h-9 w-9 text-blue-500" />
            </div>
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold mb-1 bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">All Documents</h1>
              <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Search and access documents across all projects</p>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-8 space-y-3">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-blue-500" />
            <input
              placeholder="Search documents by name, project, or type..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              className={`w-full pl-12 pr-4 py-4 rounded-2xl text-base transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${isDark ? 'bg-gray-800/60 border-2 border-gray-600 text-gray-100 placeholder-gray-400 focus:ring-offset-gray-900' : 'bg-white border-2 border-gray-300 text-gray-900 placeholder-gray-500 focus:ring-offset-white'}`}
            />
          </div>
          <div className="flex items-center justify-between">
            <p className={`text-base ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Showing <span className="font-semibold text-blue-500">{resultCount}</span> document{resultCount !== 1 ? 's' : ''}
            </p>
          </div>
        </div>

        {/* Document Cards */}
        {docs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {docs.map((d) => {
              const typeColor = TYPE_COLORS[d.type] || TYPE_COLORS.pdf;
              return (
                <div
                  key={d.id}
                  className={`rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${isDark ? 'bg-gray-900/80 border-gray-700 hover:border-blue-600/50' : 'bg-white border-gray-200 hover:border-blue-300'}`}
                >
                  {/* Top: Icon + Type badge */}
                  <div className="flex items-start justify-between mb-5">
                    <div className={`p-4 rounded-xl ${isDark ? 'bg-blue-600/10 border border-blue-600/20' : 'bg-blue-50 border border-blue-200'}`}>
                      <File className="h-8 w-8 text-blue-500" />
                    </div>
                    <span className={`px-4 py-1.5 rounded-full text-sm font-semibold border uppercase tracking-wide ${isDark ? typeColor.dark : typeColor.light}`}>
                      .{d.type}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className={`text-xl font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {d.title}
                  </h3>

                  {/* Info rows */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3">
                      <FolderOpen className={`h-5 w-5 shrink-0 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                      <span className={`text-base ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Project: <span className="font-semibold">{d.project}</span></span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Calendar className={`h-5 w-5 shrink-0 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                      <span className={`text-base ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Uploaded: <span className="font-semibold">{d.uploadedAt}</span></span>
                    </div>
                    <div className="flex items-center gap-3">
                      <HardDrive className={`h-5 w-5 shrink-0 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                      <span className={`text-base ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Size: <span className="font-semibold">{d.sizeKB} KB</span></span>
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className={`flex gap-3 pt-5 border-t ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
                    <button className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all ${isDark ? 'bg-gray-800 text-gray-300 hover:bg-blue-600/20 hover:text-blue-400 border border-gray-700' : 'bg-gray-50 text-gray-700 hover:bg-blue-50 hover:text-blue-600 border border-gray-200'}`}>
                      <Eye className="h-5 w-5" /> Preview
                    </button>
                    <button className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all ${isDark ? 'bg-gray-800 text-gray-300 hover:bg-green-600/20 hover:text-green-400 border border-gray-700' : 'bg-gray-50 text-gray-700 hover:bg-green-50 hover:text-green-600 border border-gray-200'}`}>
                      <Download className="h-5 w-5" /> Download
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className={`rounded-2xl p-16 text-center ${isDark ? 'bg-gray-900/50 border-2 border-gray-700' : 'bg-white/50 border-2 border-gray-200'}`}>
            <div className="flex flex-col items-center gap-4">
              <div className={`p-4 rounded-2xl ${isDark ? 'bg-gray-800/50' : 'bg-gray-100'}`}>
                <File className={`h-14 w-14 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
              </div>
              <div>
                <p className={`text-lg font-semibold ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>No documents found</p>
                <p className={`text-base ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{query ? 'Try adjusting your search query' : 'No documents available yet'}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UniversalDocs;
