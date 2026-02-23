import React, { useState, useMemo } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { AlertTriangle, CheckCircle, Clock, X, ExternalLink, BarChart3, ShieldCheck, Zap, Search } from 'lucide-react';
import { useAppSelector } from '@/store/hooks';
import { Project, mockProjects } from '@/pages/shared/data/mockProjects';

// Mock Data Structure
const getProjectReportData = (projectId: string) => {
  const project = mockProjects.find(p => p.id === projectId);

  return {
    systemIssuesData: {
      total: Math.floor(Math.random() * 20) + 5,
      breakdown: [
        { severity: 'High', count: Math.floor(Math.random() * 5) + 1, color: 'red' },
        { severity: 'Medium', count: Math.floor(Math.random() * 8) + 3, color: 'yellow' },
        { severity: 'Low', count: Math.floor(Math.random() * 6) + 2, color: 'green' }
      ]
    },
    documentPipelineData: {
      regulated: project?.totalDocuments || 0,
      processing: Math.floor((project?.totalDocuments || 0) * 0.15),
      total: project?.totalDocuments || 0,
      percentage: Math.round((1 - (Math.floor((project?.totalDocuments || 0) * 0.15) / (project?.totalDocuments || 1))) * 100)
    },
    rulesEngineData: [
      {
        id: 1,
        rule: `${project?.name} Compliance Check`,
        project: project?.department || 'N/A',
        generated: '2 hours ago',
        status: 'pending' as const
      },
      {
        id: 2,
        rule: `Quality Assurance Protocol - ${project?.name}`,
        project: project?.department || 'N/A',
        generated: '5 hours ago',
        status: 'pending' as const
      },
      {
        id: 3,
        rule: `Supply Chain Validation - ${project?.missionType}`,
        project: project?.department || 'N/A',
        generated: '1 day ago',
        status: 'pending' as const
      }
    ],
    taskOverviewData: [
      { name: 'Completed', value: Math.floor(project?.progress || 0), color: '#10b981' },
      { name: 'In-Progress', value: Math.floor((100 - (project?.progress || 0)) * 0.7), color: '#3b82f6' },
      { name: 'Overdue', value: Math.floor(project?.issuesRemaining || 0), color: '#ef4444' }
    ],
    dailyPdfRegulationData: [
      { day: 'Mon', [project?.department || 'Dept1']: 145, 'Other': 98 },
      { day: 'Tue', [project?.department || 'Dept1']: 152, 'Other': 105 },
      { day: 'Wed', [project?.department || 'Dept1']: 168, 'Other': 112 },
      { day: 'Thu', [project?.department || 'Dept1']: 175, 'Other': 118 },
      { day: 'Fri', [project?.department || 'Dept1']: 182, 'Other': 125 },
      { day: 'Sat', [project?.department || 'Dept1']: 95, 'Other': 68 },
      { day: 'Sun', [project?.department || 'Dept1']: 88, 'Other': 62 },
    ]
  };
};

const getHeatmapColor = (intensity: number, isDark: boolean) => {
  const lightColors = ['#dbeafe', '#93c5fd', '#3b82f6', '#1d4ed8', '#1e3a8a'];
  const darkColors = ['#1e3a8a', '#1d4ed8', '#3b82f6', '#ef4444', '#dc2626'];
  return isDark ? darkColors[intensity - 1] : lightColors[intensity - 1];
};

const calculateAuditReadiness = (systemIssuesTotal: number, pendingRulesCount: number) => {
  const baseScore = 100;
  const issuesPenalty = systemIssuesTotal * 0.3;
  const pendingRulesPenalty = pendingRulesCount * 0.5;
  return Math.max(0, Math.min(100, baseScore - issuesPenalty - pendingRulesPenalty));
};

const bottleneckData = [
  { stage: 'Document Upload', delay: 5, intensity: 1 },
  { stage: 'Auto Processing', delay: 12, intensity: 2 },
  { stage: 'Manual Review', delay: 40, intensity: 5, highlight: true },
  { stage: 'Quality Check', delay: 18, intensity: 3 },
  { stage: 'Final Approval', delay: 8, intensity: 2 },
];

const ViewReports: React.FC = () => {
  const { isDark } = useAppSelector((s) => s.theme);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedRule, setSelectedRule] = useState<any>(null);
  const [rules, setRules] = useState<any[]>([]);

  // Filter projects based on search
  const filteredProjects = useMemo(() => {
    const query = searchQuery.toLowerCase();
    const filtered = mockProjects.filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.department.toLowerCase().includes(query) ||
      p.missionType.toLowerCase().includes(query)
    );

    // Group by status
    const ongoing = filtered.filter(p => p.status === 'ongoing');
    const completed = filtered.filter(p => p.status === 'archived');

    return { ongoing, completed };
  }, [searchQuery]);

  const handleProjectSelect = (project: Project) => {
    setSelectedProject(project);
    setSearchQuery(project.name);
    setShowSuggestions(false);

    // Initialize rules for this project
    const reportData = getProjectReportData(project.id);
    setRules(reportData.rulesEngineData);
  };

  const handleRuleAction = (ruleId: number, action: 'approve' | 'reject') => {
    setRules(rules.map(rule =>
      rule.id === ruleId ? { ...rule, status: action === 'approve' ? 'approved' : 'rejected' } : rule
    ));
  };

  if (!selectedProject) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
        <div className="w-full max-w-2xl">
          {/* Header */}
          <div className="mb-8 text-center">
            <h1 className={`text-4xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Project Reports
            </h1>
            <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Search and select a project to view detailed analytics and reports
            </p>
          </div>

          {/* Search Box */}
          <div className="relative mb-8">
            <div className={`relative rounded-2xl border-2 transition-all ${showSuggestions
                ? isDark ? 'border-indigo-500 bg-gray-800' : 'border-indigo-600 bg-white'
                : isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'
              }`}>
              <Search className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? 'text-gray-500' : 'text-gray-400'
                }`} />
              <input
                type="text"
                placeholder="Search projects by name, department, or mission type..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                className={`w-full pl-12 pr-4 py-4 text-lg rounded-xl bg-transparent outline-none ${isDark ? 'text-white placeholder-gray-500' : 'text-gray-900 placeholder-gray-400'
                  }`}
              />
            </div>

            {/* Suggestions Dropdown */}
            {showSuggestions && searchQuery && (
              <div className={`absolute top-full left-0 right-0 mt-2 rounded-xl border shadow-2xl z-50 max-h-[500px] overflow-y-auto ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
                }`}>
                {/* Active/Ongoing Projects */}
                {filteredProjects.ongoing.length > 0 && (
                  <div>
                    <div className={`px-4 py-3 font-semibold text-sm ${isDark ? 'text-indigo-400 bg-gray-700/50' : 'text-indigo-600 bg-indigo-50'
                      }`}>
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${isDark ? 'bg-indigo-400' : 'bg-indigo-600'}`} />
                        Ongoing Projects ({filteredProjects.ongoing.length})
                      </div>
                    </div>
                    {filteredProjects.ongoing.map((project) => (
                      <button
                        key={project.id}
                        onClick={() => handleProjectSelect(project)}
                        className={`w-full px-4 py-3 text-left transition-colors border-0 ${isDark
                            ? 'hover:bg-gray-700 text-white'
                            : 'hover:bg-gray-50 text-gray-900'
                          }`}
                      >
                        <div className="font-semibold">{project.name}</div>
                        <div className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          {project.department} • {project.progress}% Complete
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                {/* Divider */}
                {filteredProjects.ongoing.length > 0 && filteredProjects.completed.length > 0 && (
                  <div className={`h-px ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`} />
                )}

                {/* Completed Projects */}
                {filteredProjects.completed.length > 0 && (
                  <div>
                    <div className={`px-4 py-3 font-semibold text-sm ${isDark ? 'text-green-400 bg-gray-700/50' : 'text-green-600 bg-green-50'
                      }`}>
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${isDark ? 'bg-green-400' : 'bg-green-600'}`} />
                        Completed Projects ({filteredProjects.completed.length})
                      </div>
                    </div>
                    {filteredProjects.completed.map((project) => (
                      <button
                        key={project.id}
                        onClick={() => handleProjectSelect(project)}
                        className={`w-full px-4 py-3 text-left transition-colors border-0 ${isDark
                            ? 'hover:bg-gray-700 text-white'
                            : 'hover:bg-gray-50 text-gray-900'
                          }`}
                      >
                        <div className="font-semibold">{project.name}</div>
                        <div className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          {project.department} • Completed on {project.completionDate}
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                {/* No Results */}
                {filteredProjects.ongoing.length === 0 && filteredProjects.completed.length === 0 && (
                  <div className={`p-8 text-center ${isDark ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                    <p className="text-sm">No projects found matching your search</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* All Projects Quick View */}
          {!searchQuery && (
            <div>
              <p className={`text-sm font-semibold mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Recent Projects
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {mockProjects.slice(0, 4).map((project) => (
                  <button
                    key={project.id}
                    onClick={() => handleProjectSelect(project)}
                    className={`p-4 rounded-lg border transition-all text-left ${isDark
                        ? 'bg-gray-800 border-gray-700 hover:border-indigo-500 hover:bg-gray-700'
                        : 'bg-white border-gray-200 hover:border-indigo-400 hover:bg-indigo-50'
                      }`}
                  >
                    <div className="font-semibold">{project.name}</div>
                    <div className={`text-xs mt-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      {project.department}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Report View
  const reportData = getProjectReportData(selectedProject.id);
  const systemIssuesData = reportData.systemIssuesData;
  const documentPipelineData = reportData.documentPipelineData;
  const taskOverviewData = reportData.taskOverviewData;
  const dailyPdfRegulationData = reportData.dailyPdfRegulationData;
  const auditReadinessScore = calculateAuditReadiness(systemIssuesData.total, rules.filter(r => r.status === 'pending').length);
  const totalTasks = taskOverviewData.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="h-[calc(100vh-4rem)] overflow-hidden">
      <div className="h-full overflow-y-auto">
        <div className="container mx-auto px-6 py-8 max-w-[1800px]">
          {/* Page Header with Back Button */}
          <div className="mb-8 flex items-start justify-between">
            <div>
              <button
                onClick={() => {
                  setSelectedProject(null);
                  setSearchQuery('');
                }}
                className={`flex items-center gap-2 mb-4 text-sm font-semibold transition-colors ${isDark
                    ? 'text-indigo-400 hover:text-indigo-300'
                    : 'text-indigo-600 hover:text-indigo-700'
                  }`}
              >
                ← Change Project
              </button>
              <h1 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {selectedProject.name} - Reports
              </h1>
              <p className={`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                {selectedProject.department} • {selectedProject.missionType}
              </p>
            </div>
          </div>

          {/* Reports Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {/* System Issues */}
            <div
              className={`
                rounded-xl border p-6 transition-all shadow-sm hover:shadow-md
                ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}
              `}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  System Issues
                </h3>
                <div className={`p-2 rounded-lg ${isDark ? 'bg-red-600/10' : 'bg-red-50'}`}>
                  <AlertTriangle className={`h-5 w-5 ${isDark ? 'text-red-400' : 'text-red-600'}`} />
                </div>
              </div>

              <div className="mb-6">
                <p className={`text-4xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {systemIssuesData.total}
                </p>
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  Total Issues
                </p>
              </div>

              {/* Horizontal Stacked Bar */}
              <div className="mb-4">
                <div className="flex h-8 rounded-lg overflow-hidden">
                  {systemIssuesData.breakdown.map((item) => (
                    <div
                      key={item.severity}
                      className={`flex items-center justify-center text-xs font-bold transition-all hover:opacity-80 cursor-pointer
                        ${item.color === 'red' ? 'bg-red-500 text-white' : ''}
                        ${item.color === 'yellow' ? 'bg-yellow-500 text-gray-900' : ''}
                        ${item.color === 'green' ? 'bg-green-500 text-white' : ''}
                      `}
                      style={{ width: `${(item.count / systemIssuesData.total) * 100}%` }}
                      title={`${item.severity}: ${item.count}`}
                    >
                      {item.count}
                    </div>
                  ))}
                </div>
              </div>

              {/* Legend */}
              <div className="space-y-2 mb-6">
                {systemIssuesData.breakdown.map((item) => (
                  <div key={item.severity} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-3 h-3 rounded-sm
                          ${item.color === 'red' ? 'bg-red-500' : ''}
                          ${item.color === 'yellow' ? 'bg-yellow-500' : ''}
                          ${item.color === 'green' ? 'bg-green-500' : ''}
                        `}
                      />
                      <span className={`text-xs font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        {item.severity}
                      </span>
                    </div>
                    <span className={`text-sm font-bold ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>
                      {item.count} ({Math.round((item.count / systemIssuesData.total) * 100)}%)
                    </span>
                  </div>
                ))}
              </div>

              {/* Additional Stats */}
              <div className={`mt-4 pt-4 border-t ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>Resolved Today</p>
                    <p className={`text-lg font-bold ${isDark ? 'text-green-400' : 'text-green-600'}`}>7</p>
                  </div>
                  <div>
                    <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>Avg Resolution</p>
                    <p className={`text-lg font-bold ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>2.4h</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Document Pipeline */}
            <div
              className={`
                rounded-xl border p-6 transition-all shadow-sm hover:shadow-md
                ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}
              `}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  Document Pipeline
                </h3>
                <div className={`p-2 rounded-lg ${isDark ? 'bg-blue-600/10' : 'bg-blue-50'}`}>
                  <ExternalLink className={`h-5 w-5 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <p className={`text-xs font-medium mb-1 ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>
                    Documents
                  </p>
                  <p className={`text-3xl font-bold ${isDark ? 'text-green-400' : 'text-green-600'}`}>
                    {documentPipelineData.regulated}
                  </p>
                </div>
                <div>
                  <p className={`text-xs font-medium mb-1 ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>
                    Processing
                  </p>
                  <p className={`text-3xl font-bold ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                    {documentPipelineData.processing}
                  </p>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className={`text-xs font-medium ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>
                    Availability
                  </p>
                  <p className={`text-sm font-bold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    {documentPipelineData.percentage}%
                  </p>
                </div>
                <div className={`h-2 rounded-full overflow-hidden ${isDark ? 'bg-gray-800' : 'bg-gray-200'}`}>
                  <div
                    className={`h-full bg-gradient-to-r from-green-500 to-green-600 transition-all duration-300 ${documentPipelineData.processing > 0 ? 'animate-pulse' : ''
                      }`}
                    style={{ width: `${documentPipelineData.percentage}%` }}
                  />
                </div>
              </div>

              <div className={`pt-6 mt-6 border-t space-y-3 ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
                <div className="flex items-center justify-between">
                  <span className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>Total Size</span>
                  <span className={`text-sm font-bold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    {(documentPipelineData.regulated * 2.5).toFixed(1)} MB
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>Avg. File Size</span>
                  <span className={`text-sm font-bold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>2.5 MB</span>
                </div>
              </div>
            </div>

            {/* Task Overview */}
            <div
              className={`
                rounded-xl border p-6 transition-all shadow-sm hover:shadow-md h-full
                ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}
              `}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  Task Overview
                </h3>
                <div className={`p-2 rounded-lg ${isDark ? 'bg-purple-600/10' : 'bg-purple-50'}`}>
                  <Clock className={`h-5 w-5 ${isDark ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
              </div>

              <div className="space-y-3">
                {taskOverviewData.map((task) => (
                  <div
                    key={task.name}
                    className={`p-3 rounded-lg transition-all ${isDark ? 'bg-gray-800/40 hover:bg-gray-800/60' : 'bg-gray-50 hover:bg-gray-100'}`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full shadow-sm"
                          style={{ backgroundColor: task.color }}
                        />
                        <span className={`text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                          {task.name}
                        </span>
                      </div>
                      <span className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        {task.value}
                      </span>
                    </div>
                    <div className={`h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`}>
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${(task.value / totalTasks) * 100}%`,
                          backgroundColor: task.color
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className={`mt-4 pt-4 border-t ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
                <div className="flex items-center justify-between">
                  <span className={`text-sm font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    Total Tasks
                  </span>
                  <span className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {totalTasks}
                  </span>
                </div>
              </div>
            </div>

            {/* Review Generated Rules */}
            <div
              className={`
                md:col-span-2 xl:col-span-3 rounded-xl border p-6 transition-all shadow-sm hover:shadow-md
                ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}
              `}
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    Review Generated Rules
                  </h3>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    Compliance rules pending review for {selectedProject.name}
                  </p>
                </div>
                <div className={`p-2 rounded-lg ${isDark ? 'bg-purple-600/10' : 'bg-purple-50'}`}>
                  <CheckCircle className={`h-5 w-5 ${isDark ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
              </div>

              <div className="space-y-3">
                {rules.map((rule) => (
                  <div
                    key={rule.id}
                    className={`
                      p-4 rounded-lg border transition-all
                      ${isDark ? 'bg-gray-800 border-gray-700 hover:border-gray-600' : 'bg-gray-50 border-gray-200 hover:border-gray-300'}
                      ${rule.status !== 'pending' ? 'opacity-60' : ''}
                    `}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <button
                          onClick={() => setSelectedRule(rule)}
                          className={`font-bold text-base mb-2 text-left hover:underline transition-colors ${isDark ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'
                            }`}
                        >
                          {rule.rule}
                        </button>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`
                            px-3 py-1 rounded-full text-xs font-semibold
                            ${isDark ? 'bg-purple-600/20 text-purple-400 border border-purple-500/30' : 'bg-purple-50 text-purple-700 border border-purple-200'}
                          `}>
                            {rule.project}
                          </span>
                          <span className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>•</span>
                          <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                            {rule.generated}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {rule.status === 'pending' ? (
                          <>
                            <button
                              onClick={() => handleRuleAction(rule.id, 'approve')}
                              className={`
                                px-4 py-2 rounded-lg text-xs font-semibold transition-all
                                ${isDark
                                  ? 'bg-green-600/20 text-green-400 hover:bg-green-600/40 hover:scale-105 border border-green-500/30 hover:border-green-500/50'
                                  : 'bg-green-50 text-green-700 hover:bg-green-200 hover:scale-105 border border-green-200 hover:border-green-300'
                                }
                              `}
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => handleRuleAction(rule.id, 'reject')}
                              className={`
                                px-4 py-2 rounded-lg text-xs font-semibold transition-all
                                ${isDark
                                  ? 'bg-red-600/20 text-red-400 hover:bg-red-600/40 hover:scale-105 border border-red-500/30 hover:border-red-500/50'
                                  : 'bg-red-50 text-red-700 hover:bg-red-200 hover:scale-105 border border-red-200 hover:border-red-300'
                                }
                              `}
                            >
                              Reject
                            </button>
                          </>
                        ) : (
                          <span
                            className={`
                              px-4 py-2 rounded-lg text-xs font-semibold
                              ${rule.status === 'approved'
                                ? isDark ? 'bg-green-600/20 text-green-400' : 'bg-green-100 text-green-700'
                                : isDark ? 'bg-red-600/20 text-red-400' : 'bg-red-100 text-red-700'
                              }
                            `}
                          >
                            {rule.status === 'approved' ? 'Approved' : 'Rejected'}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Audit Readiness Score */}
            <div
              className={`
                rounded-xl border p-6 transition-all shadow-sm hover:shadow-md h-full
                ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}
              `}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  Audit Readiness
                </h3>
                <div className={`p-2 rounded-lg ${isDark ? 'bg-emerald-600/10' : 'bg-emerald-50'}`}>
                  <ShieldCheck className={`h-5 w-5 ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
              </div>

              <div className="flex flex-col items-center justify-center py-4">
                <div className="relative" style={{ width: '160px', height: '160px' }}>
                  <svg width="160" height="160" viewBox="0 0 160 160">
                    <defs>
                      <linearGradient id="auditGaugeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#6366f1" />
                        <stop offset="50%" stopColor="#8b5cf6" />
                        <stop offset="100%" stopColor="#10b981" />
                      </linearGradient>
                    </defs>
                    <circle
                      cx="80"
                      cy="80"
                      r="60"
                      fill="none"
                      stroke={isDark ? '#1f2937' : '#f3f4f6'}
                      strokeWidth="16"
                    />
                    <circle
                      cx="80"
                      cy="80"
                      r="60"
                      fill="none"
                      stroke="url(#auditGaugeGradient)"
                      strokeWidth="16"
                      strokeDasharray={`${(auditReadinessScore / 100) * 377} 377`}
                      strokeLinecap="round"
                      transform="rotate(-90 80 80)"
                      style={{ transition: 'stroke-dasharray 0.8s ease-in-out' }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <p className="text-5xl font-bold bg-gradient-to-br from-indigo-500 via-purple-500 to-emerald-500 bg-clip-text text-transparent">
                        {Math.round(auditReadinessScore)}%
                      </p>
                    </div>
                  </div>
                </div>

                <div className={`mt-4 px-3 py-2 rounded-lg text-center ${isDark ? 'bg-emerald-600/10' : 'bg-emerald-50'}`}>
                  <p className={`text-xs font-semibold ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`}>
                    ISO-27001 Ready
                  </p>
                </div>
              </div>

              <div className={`mt-4 pt-4 border-t space-y-3 ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
                <div className={`flex items-center justify-between p-2 rounded-lg ${isDark ? 'bg-red-600/5' : 'bg-red-50/50'}`}>
                  <div className="flex items-center gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full ${isDark ? 'bg-red-400' : 'bg-red-500'}`}></div>
                    <span className={`text-xs font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      Issues
                    </span>
                  </div>
                  <span className={`text-xs font-bold ${isDark ? 'text-red-400' : 'text-red-600'}`}>
                    -{(systemIssuesData.total * 0.3).toFixed(1)}%
                  </span>
                </div>
              </div>
            </div>

            {/* Efficiency Bottleneck */}
            <div
              className={`
                rounded-xl border p-6 transition-all shadow-sm hover:shadow-md h-full
                ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}
              `}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  Efficiency Bottleneck
                </h3>
                <div className={`p-2 rounded-lg ${isDark ? 'bg-orange-600/10' : 'bg-orange-50'}`}>
                  <Zap className={`h-5 w-5 ${isDark ? 'text-orange-400' : 'text-orange-600'}`} />
                </div>
              </div>

              <div className={`mb-6 p-3 rounded-lg border ${isDark ? 'bg-red-600/10 border-red-500/30' : 'bg-red-50 border-red-200'}`}>
                <div className="flex items-start gap-2">
                  <AlertTriangle className={`h-4 w-4 mt-0.5 ${isDark ? 'text-red-400' : 'text-red-600'}`} />
                  <div className="flex-1">
                    <p className={`text-sm font-bold ${isDark ? 'text-red-400' : 'text-red-700'}`}>
                      Manual Review
                    </p>
                    <p className={`text-xs mt-1 ${isDark ? 'text-red-300' : 'text-red-600'}`}>
                      Taking <span className="font-bold">40% longer</span> this week
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {bottleneckData.map((item) => (
                  <div key={item.stage}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className={`text-xs font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                        {item.stage}
                      </span>
                      <span className={`text-xs font-bold ${item.highlight
                          ? isDark ? 'text-red-400' : 'text-red-600'
                          : isDark ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                        +{item.delay}%
                      </span>
                    </div>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((block) => (
                        <div
                          key={block}
                          className={`flex-1 h-2 rounded-sm transition-all ${block <= item.intensity ? '' : 'opacity-20'
                            }`}
                          style={{
                            backgroundColor: block <= item.intensity
                              ? getHeatmapColor(item.intensity, isDark)
                              : isDark ? '#374151' : '#e5e7eb'
                          }}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Deliverables & Milestones */}
            <div
              className={`
                rounded-xl border p-6 transition-all shadow-sm hover:shadow-md
                ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}
              `}
            >
              <h3 className={`text-lg font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Key Deliverables
              </h3>

              <div className="space-y-3">
                {[
                  { name: 'Core System Implementation', status: 'completed', progress: 100 },
                  { name: 'Testing & QA Phase', status: 'in-progress', progress: 75 },
                  { name: 'Documentation', status: 'pending', progress: 40 },
                  { name: 'Deployment & Launch', status: 'pending', progress: 0 }
                ].map((deliverable, idx) => (
                  <div key={idx} className={`p-3 rounded-lg ${isDark ? 'bg-gray-800/40 hover:bg-gray-800/60' : 'bg-gray-50 hover:bg-gray-100'}`}>
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                          {deliverable.name}
                        </p>
                        <span className={`text-xs inline-block mt-1 px-2 py-1 rounded ${deliverable.status === 'completed' ? isDark ? 'bg-green-600/20 text-green-400' : 'bg-green-100 text-green-700' :
                            deliverable.status === 'in-progress' ? isDark ? 'bg-blue-600/20 text-blue-400' : 'bg-blue-100 text-blue-700' :
                              isDark ? 'bg-gray-700 text-gray-300' : 'bg-gray-200 text-gray-700'
                          }`}>
                          {deliverable.status === 'completed' ? '✓ Done' :
                            deliverable.status === 'in-progress' ? '⟳ In Progress' :
                              '○ Pending'}
                        </span>
                      </div>
                      <span className={`text-xs font-bold ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                        {deliverable.progress}%
                      </span>
                    </div>
                    <div className={`h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`}>
                      <div
                        className={`h-full rounded-full transition-all ${deliverable.status === 'completed' ? 'bg-green-500' :
                            deliverable.status === 'in-progress' ? 'bg-blue-500' :
                              'bg-gray-400'
                          }`}
                        style={{ width: `${deliverable.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Daily PDF Regulation */}
            <div
              className={`
                xl:col-span-3 md:col-span-2 rounded-xl border p-6 transition-all shadow-sm hover:shadow-md
                ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}
              `}
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    Document Activity
                  </h3>
                  <p className={`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    Weekly activity for {selectedProject.name}
                  </p>
                </div>
                <div className={`p-2 rounded-lg ${isDark ? 'bg-blue-600/10' : 'bg-blue-50'}`}>
                  <BarChart3 className={`h-5 w-5 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
              </div>

              <div className="w-full" style={{ height: '400px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={dailyPdfRegulationData}
                    margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#374151' : '#e5e7eb'} opacity={0.5} />
                    <XAxis dataKey="day" tick={{ fill: isDark ? '#9ca3af' : '#6b7280', fontSize: 12 }} />
                    <YAxis tick={{ fill: isDark ? '#9ca3af' : '#6b7280', fontSize: 12 }} />
                    <Tooltip contentStyle={{ backgroundColor: isDark ? '#1f2937' : '#ffffff' }} />
                    <Legend />
                    <Bar dataKey={selectedProject.department} stackId="a" fill="#10b981" />
                    <Bar dataKey="Other" stackId="a" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Centered Overview & Budget Row */}
            <div className="md:col-span-2 xl:col-span-3">
              <div className="flex flex-col md:flex-row items-stretch gap-6">
                <div className={`flex-1 rounded-xl border p-6 transition-all shadow-sm hover:shadow-md ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}>
                  <h3 className={`text-lg font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    Project Overview
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <p className={`text-xs font-semibold uppercase tracking-wider mb-2 ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>
                        Current Status
                      </p>
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${selectedProject.status === 'ongoing' ? 'bg-blue-500 animate-pulse' : 'bg-green-500'}`} />
                        <span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                          {selectedProject.status === 'ongoing' ? 'Active & In Progress' : 'Completed'}
                        </span>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <p className={`text-xs font-semibold uppercase tracking-wider ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>
                          Completion
                        </p>
                        <span className={`text-sm font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                          {selectedProject.progress}%
                        </span>
                      </div>
                      <div className={`h-2 rounded-full overflow-hidden ${isDark ? 'bg-gray-800' : 'bg-gray-200'}`}>
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${selectedProject.progress >= 80 ? 'bg-green-500' :
                              selectedProject.progress >= 50 ? 'bg-blue-500' :
                                'bg-yellow-500'
                            }`}
                          style={{ width: `${selectedProject.progress}%` }}
                        />
                      </div>
                    </div>

                    <div className={`pt-4 space-y-3 border-t ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>Start Date</p>
                          <p className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                            {selectedProject.initiationDate}
                          </p>
                        </div>
                        <div>
                          <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>
                            {selectedProject.status === 'ongoing' ? 'Target End' : 'Completed'}
                          </p>
                          <p className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                            {selectedProject.status === 'ongoing'
                              ? selectedProject.expectedCompletionDate
                              : selectedProject.completionDate}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className={`flex-1 rounded-xl border p-6 transition-all shadow-sm hover:shadow-md ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}>
                  <h3 className={`text-lg font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    Resources & Budget
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <p className={`text-xs font-semibold uppercase tracking-wider mb-2 ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>
                        Team Members
                      </p>
                      <p className={`text-3xl font-bold ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`}>
                        {Math.floor(Math.random() * 20) + 8}
                      </p>
                    </div>

                    <div className={`pt-4 border-t ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
                      <p className={`text-xs font-semibold uppercase tracking-wider mb-2 ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>
                        Budget Utilization
                      </p>
                      <div className="flex items-center justify-between mb-2">
                        <span className={`text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                          Allocated
                        </span>
                        <span className={`text-sm font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                          ${(Math.random() * 500 + 100).toFixed(0)}K
                        </span>
                      </div>
                      <div className={`h-2 rounded-full overflow-hidden ${isDark ? 'bg-gray-800' : 'bg-gray-200'}`}>
                        <div
                          className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                          style={{ width: '68%' }}
                        />
                      </div>
                      <p className={`text-xs mt-2 ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>
                        68% utilized
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Rule Details Modal */}
          {selectedRule && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div
                className={`
                  max-w-2xl w-full rounded-xl border shadow-2xl
                  ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}
                `}
              >
                <div className={`flex items-start justify-between p-6 border-b ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
                  <div className="flex-1">
                    <h3 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      Rule Details
                    </h3>
                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      {selectedRule.rule}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedRule(null)}
                    className={`p-2 rounded-lg transition-all ${isDark ? 'hover:bg-gray-800 text-gray-400 hover:text-gray-300' : 'hover:bg-gray-100 text-gray-500 hover:text-gray-700'
                      }`}
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <label className={`text-xs font-semibold uppercase tracking-wider mb-2 block ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      Project
                    </label>
                    <span className={`
                      inline-block px-4 py-2 rounded-full text-sm font-semibold
                      ${isDark ? 'bg-purple-600/20 text-purple-400 border border-purple-500/30' : 'bg-purple-50 text-purple-700 border border-purple-200'}
                    `}>
                      {selectedProject.name}
                    </span>
                  </div>

                  <div>
                    <label className={`text-xs font-semibold uppercase tracking-wider mb-2 block ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      Status
                    </label>
                    <span className={`
                      inline-block px-4 py-2 rounded-lg text-sm font-semibold
                      ${selectedRule.status === 'pending'
                        ? isDark ? 'bg-yellow-600/20 text-yellow-400' : 'bg-yellow-100 text-yellow-700'
                        : selectedRule.status === 'approved'
                          ? isDark ? 'bg-green-600/20 text-green-400' : 'bg-green-100 text-green-700'
                          : isDark ? 'bg-red-600/20 text-red-400' : 'bg-red-100 text-red-700'
                      }
                    `}>
                      {selectedRule.status.charAt(0).toUpperCase() + selectedRule.status.slice(1)}
                    </span>
                  </div>
                </div>

                {selectedRule.status === 'pending' && (
                  <div className={`flex items-center justify-end gap-3 p-6 border-t ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
                    <button
                      onClick={() => {
                        handleRuleAction(selectedRule.id, 'reject');
                        setSelectedRule(null);
                      }}
                      className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${isDark ? 'bg-red-600/20 text-red-400 hover:bg-red-600/40 border border-red-500/30' : 'bg-red-50 text-red-700 hover:bg-red-100 border border-red-200'}`}
                    >
                      Reject
                    </button>
                    <button
                      onClick={() => {
                        handleRuleAction(selectedRule.id, 'approve');
                        setSelectedRule(null);
                      }}
                      className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${isDark ? 'bg-green-600/20 text-green-400 hover:bg-green-600/40 border border-green-500/30' : 'bg-green-50 text-green-700 hover:bg-green-100 border border-green-200'}`}
                    >
                      Approve
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ViewReports;
