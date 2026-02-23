import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { DollarSign, Download, Search, CreditCard, FileText, ChevronDown, ChevronRight, TrendingUp, TrendingDown } from 'lucide-react';
import { useAppSelector } from '@/store/hooks';

// Mock Data
const costSummaryData = {
  mtdCost: 27685.50,
  lastMonthCost: 26123.04,
  forecastedCost: 30456.78,
  currentMonthTotal: 67985.60
};

// Generate 30 days of cost data
const generateCostBreakdownData = () => {
  const data = [];
  for (let i = 1; i <= 30; i++) {
    data.push({
      day: i,
      'Document Processing': Math.floor(Math.random() * 500 + 300),
      'API Calls': Math.floor(Math.random() * 400 + 200),
      'Storage': Math.floor(Math.random() * 300 + 150),
      'MetroInflow': Math.floor(Math.random() * 450 + 250),
      'Vyomfix Core': Math.floor(Math.random() * 400 + 200),
      'AeroLink': Math.floor(Math.random() * 350 + 150),
      'US-East': Math.floor(Math.random() * 500 + 250),
      'EU-West': Math.floor(Math.random() * 400 + 200),
      'Asia-Pacific': Math.floor(Math.random() * 300 + 100),
    });
  }
  return data;
};

const costBreakdownData = generateCostBreakdownData();

const groupByOptions = {
  service: ['Document Processing', 'API Calls', 'Storage'],
  project: ['MetroInflow', 'Vyomfix Core', 'AeroLink'],
  region: ['US-East', 'EU-West', 'Asia-Pacific']
};

const colorPalette = {
  service: {
    'Document Processing': '#6366f1', // Indigo
    'API Calls': '#10b981',           // Emerald
    'Storage': '#f59e0b'              // Amber
  },
  project: {
    'MetroInflow': '#6366f1',         // Indigo
    'Vyomfix Core': '#10b981',        // Emerald
    'AeroLink': '#f43f5e'             // Rose
  },
  region: {
    'US-East': '#6366f1',             // Indigo
    'EU-West': '#10b981',             // Emerald
    'Asia-Pacific': '#f59e0b'         // Amber
  }
};

const billingTableData = [
  {
    id: 1,
    service: 'Document Processing',
    usageType: 'PDF Regulation',
    region: 'US-East',
    units: '12,458 PDFs',
    totalCost: 8234.56,
    breakdown: [
      { item: 'Standard Processing', qty: 10200, rate: 0.65, cost: 6630.00 },
      { item: 'Priority Processing', qty: 2258, rate: 0.71, cost: 1604.56 }
    ]
  },
  {
    id: 2,
    service: 'API Calls',
    usageType: 'REST API Requests',
    region: 'EU-West',
    units: '2.4M requests',
    totalCost: 3456.78,
    breakdown: [
      { item: 'GET Requests', qty: 1800000, rate: 0.0012, cost: 2160.00 },
      { item: 'POST Requests', qty: 600000, rate: 0.0022, cost: 1296.78 }
    ]
  },
  {
    id: 3,
    service: 'Storage',
    usageType: 'Document Archive',
    region: 'US-East',
    units: '45.6 TB',
    totalCost: 2145.90,
    breakdown: [
      { item: 'Standard Storage', qty: 35.2, rate: 45.00, cost: 1584.00 },
      { item: 'Archive Storage', qty: 10.4, rate: 54.00, cost: 561.90 }
    ]
  },
  {
    id: 4,
    service: 'Compliance Engine',
    usageType: 'Rule Validation',
    region: 'EU-West',
    units: '8,945 validations',
    totalCost: 1876.23,
    breakdown: [
      { item: 'ISO-27001 Rules', qty: 5200, rate: 0.18, cost: 936.00 },
      { item: 'Custom Rules', qty: 3745, rate: 0.25, cost: 936.25 }
    ]
  }
];

const recentInvoices = [
  { id: 'INV-2026-001', date: 'Jan 31, 2026', amount: 26123.04, status: 'Paid' },
  { id: 'INV-2026-002', date: 'Dec 31, 2025', amount: 24567.89, status: 'Paid' },
  { id: 'INV-2026-003', date: 'Nov 30, 2025', amount: 23890.45, status: 'Paid' },
  { id: 'INV-2026-004', date: 'Oct 31, 2025', amount: 25234.12, status: 'Paid' }
];

const ViewBillsContent: React.FC = () => {
  const { isDark } = useAppSelector((s) => s.theme);
  const [groupBy, setGroupBy] = useState<'service' | 'project' | 'region'>('service');
  const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set());
  const [searchQuery, setSearchQuery] = useState('');

  const toggleRowExpansion = (id: number) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedRows(newExpanded);
  };

  const filteredTableData = billingTableData.filter(row =>
    row.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
    row.usageType.toLowerCase().includes(searchQuery.toLowerCase()) ||
    row.region.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentStackColors = colorPalette[groupBy];
  const currentStacks = groupByOptions[groupBy];

  return (
    <div className="h-[calc(100vh-4rem)] overflow-hidden">
      {/* Main Content */}
      <div className="h-full overflow-y-auto">
          <div className="container mx-auto px-6 py-8 max-w-[1800px]">
            {/* Page Header */}
            <div className="mb-8">
              <h1 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Billing and Cost Management
              </h1>
              <p className={`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Track spending, analyze costs, and manage your billing preferences
              </p>
            </div>

            {/* Cost Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
              {/* MTD Cost */}
              <div className={`rounded-xl border p-6 transition-all shadow-sm hover:shadow-md ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}>
                <div className="flex items-start justify-between mb-2">
                  <p className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    Month-to-Date (MTD) Cost
                  </p>
                  <div className={`p-2 rounded-lg ${isDark ? 'bg-blue-600/10' : 'bg-blue-50'}`}>
                    <DollarSign className={`h-4 w-4 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
                  </div>
                </div>
                <p className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  ${costSummaryData.mtdCost.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </p>
                <p className={`text-xs mt-2 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                  As of {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </p>
              </div>

              {/* Last Month Cost */}
              <div className={`rounded-xl border p-6 transition-all shadow-sm hover:shadow-md ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}>
                <div className="flex items-start justify-between mb-2">
                  <p className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    Last Month's Cost
                  </p>
                  <div className={`px-2 py-1 rounded-md flex items-center gap-1 ${isDark ? 'bg-green-600/10' : 'bg-green-50'}`}>
                    <TrendingDown className={`h-3 w-3 ${isDark ? 'text-green-400' : 'text-green-600'}`} />
                    <span className={`text-xs font-semibold ${isDark ? 'text-green-400' : 'text-green-600'}`}>-5.6%</span>
                  </div>
                </div>
                <p className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  ${costSummaryData.lastMonthCost.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </p>
                <p className={`text-xs mt-2 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                  January 2026 total
                </p>
              </div>

              {/* Forecasted Cost */}
              <div className={`rounded-xl border p-6 transition-all shadow-sm hover:shadow-md ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}>
                <div className="flex items-start justify-between mb-2">
                  <p className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    Forecasted Cost
                  </p>
                  <div className={`px-2 py-1 rounded-md flex items-center gap-1 ${isDark ? 'bg-orange-600/10' : 'bg-orange-50'}`}>
                    <TrendingUp className={`h-3 w-3 ${isDark ? 'text-orange-400' : 'text-orange-600'}`} />
                    <span className={`text-xs font-semibold ${isDark ? 'text-orange-400' : 'text-orange-600'}`}>+16.6%</span>
                  </div>
                </div>
                <p className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  ${costSummaryData.forecastedCost.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </p>
                <p className={`text-xs mt-2 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                  End of month estimate
                </p>
              </div>

              {/* Current Month Total */}
              <div className={`rounded-xl border p-6 transition-all shadow-sm hover:shadow-md ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}>
                <div className="flex items-start justify-between mb-2">
                  <p className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    Current Month Total
                  </p>
                  <div className={`p-2 rounded-lg ${isDark ? 'bg-purple-600/10' : 'bg-purple-50'}`}>
                    <FileText className={`h-4 w-4 ${isDark ? 'text-purple-400' : 'text-purple-600'}`} />
                  </div>
                </div>
                <p className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  ${costSummaryData.currentMonthTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </p>
                <p className={`text-xs mt-2 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                  All services included
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
              {/* Left Column - Main Content */}
              <div className="xl:col-span-3 space-y-6">
                {/* Cost Breakdown Chart */}
                <div className={`rounded-xl border p-6 transition-all shadow-sm ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        Cost Breakdown
                      </h3>
                      <p className={`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        Last 30 days spending analysis
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <label className={`text-xs font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        Group by:
                      </label>
                      <select
                        value={groupBy}
                        onChange={(e) => setGroupBy(e.target.value as 'service' | 'project' | 'region')}
                        className={`
                          px-3 py-1.5 rounded-lg text-sm font-medium border transition-all
                          ${isDark 
                            ? 'bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700' 
                            : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                          }
                        `}
                      >
                        <option value="service">Service</option>
                        <option value="project">Project</option>
                        <option value="region">Region</option>
                      </select>
                    </div>
                  </div>

                  <div className="w-full" style={{ height: '400px' }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={costBreakdownData}
                        margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                      >
                        <CartesianGrid 
                          strokeDasharray="3 3" 
                          stroke={isDark ? '#374151' : '#e5e7eb'}
                          opacity={0.5}
                        />
                        <XAxis 
                          dataKey="day" 
                          tick={{ fill: isDark ? '#9ca3af' : '#6b7280', fontSize: 11, fontFamily: 'Inter, sans-serif' }}
                          axisLine={{ stroke: isDark ? '#4b5563' : '#d1d5db' }}
                          label={{ value: 'Day of Month', position: 'insideBottom', offset: -10, style: { fill: isDark ? '#9ca3af' : '#6b7280', fontSize: 11 } }}
                        />
                        <YAxis 
                          tick={{ fill: isDark ? '#9ca3af' : '#6b7280', fontSize: 11, fontFamily: 'Inter, sans-serif' }}
                          axisLine={{ stroke: isDark ? '#4b5563' : '#d1d5db' }}
                          label={{ 
                            value: 'Cost ($)', 
                            angle: -90, 
                            position: 'insideLeft',
                            style: { fill: isDark ? '#9ca3af' : '#6b7280', fontSize: 11, fontFamily: 'Inter, sans-serif' }
                          }}
                        />
                        <Tooltip 
                          contentStyle={{
                            backgroundColor: isDark ? '#1f2937' : '#ffffff',
                            border: isDark ? '1px solid #374151' : '1px solid #e5e7eb',
                            borderRadius: '0.5rem',
                            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                            fontFamily: 'Inter, sans-serif'
                          }}
                          labelStyle={{ color: isDark ? '#f3f4f6' : '#111827', fontWeight: 600 }}
                          itemStyle={{ color: isDark ? '#d1d5db' : '#4b5563' }}
                          formatter={(value) => `$${value}`}
                        />
                        <Legend 
                          wrapperStyle={{
                            paddingTop: '20px',
                            fontFamily: 'Inter, sans-serif',
                            fontSize: '12px'
                          }}
                          iconType="square"
                          iconSize={10}
                        />
                        {currentStacks.map((stack) => (
                          <Bar
                            key={stack}
                            dataKey={stack}
                            stackId="a"
                            fill={currentStackColors[stack as keyof typeof currentStackColors]}
                            radius={stack === currentStacks[currentStacks.length - 1] ? [4, 4, 0, 0] : [0, 0, 0, 0]}
                          />
                        ))}
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Billing Table */}
                <div className={`rounded-xl border transition-all shadow-sm ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}>
                  <div className={`p-6 border-b ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        Detailed Billing
                      </h3>
                      <button
                        className={`
                          px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 transition-all
                          ${isDark 
                            ? 'bg-blue-600/20 text-blue-400 hover:bg-blue-600/30 border border-blue-500/30' 
                            : 'bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200'
                          }
                        `}
                      >
                        <Download className="h-4 w-4" />
                        Export CSV
                      </button>
                    </div>
                    
                    {/* Search Bar */}
                    <div className="relative">
                      <Search className={`absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                      <input
                        type="text"
                        placeholder="Search by service, usage type, or region..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className={`
                          w-full pl-10 pr-4 py-2 rounded-lg text-sm border transition-all
                          ${isDark 
                            ? 'bg-gray-800 border-gray-700 text-gray-300 placeholder-gray-500 focus:border-blue-500' 
                            : 'bg-white border-gray-300 text-gray-700 placeholder-gray-400 focus:border-blue-500'
                          }
                          focus:outline-none focus:ring-2 focus:ring-blue-500/20
                        `}
                      />
                    </div>
                  </div>

                  {/* Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className={`border-b ${isDark ? 'border-gray-800 bg-gray-800/50' : 'border-gray-200 bg-gray-50'}`}>
                          <th className={`px-6 py-3 text-left text-xs font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'} uppercase tracking-wider`}>
                            Service
                          </th>
                          <th className={`px-6 py-3 text-left text-xs font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'} uppercase tracking-wider`}>
                            Usage Type
                          </th>
                          <th className={`px-6 py-3 text-left text-xs font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'} uppercase tracking-wider`}>
                            Region
                          </th>
                          <th className={`px-6 py-3 text-left text-xs font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'} uppercase tracking-wider`}>
                            Units
                          </th>
                          <th className={`px-6 py-3 text-right text-xs font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'} uppercase tracking-wider`}>
                            Total Cost
                          </th>
                        </tr>
                      </thead>
                      <tbody className={`divide-y ${isDark ? 'divide-gray-800' : 'divide-gray-200'}`}>
                        {filteredTableData.map((row) => (
                          <React.Fragment key={row.id}>
                            <tr 
                              onClick={() => toggleRowExpansion(row.id)}
                              className={`cursor-pointer transition-colors ${
                                isDark ? 'hover:bg-gray-800/50' : 'hover:bg-gray-50'
                              }`}
                            >
                              <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                                <div className="flex items-center gap-2">
                                  {expandedRows.has(row.id) ? (
                                    <ChevronDown className="h-4 w-4" />
                                  ) : (
                                    <ChevronRight className="h-4 w-4" />
                                  )}
                                  {row.service}
                                </div>
                              </td>
                              <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                                {row.usageType}
                              </td>
                              <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                                {row.region}
                              </td>
                              <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                                {row.units}
                              </td>
                              <td className={`px-6 py-4 whitespace-nowrap text-right text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                                ${row.totalCost.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                              </td>
                            </tr>
                            {expandedRows.has(row.id) && (
                              <tr className={isDark ? 'bg-gray-800/30' : 'bg-gray-50/50'}>
                                <td colSpan={5} className="px-6 py-4">
                                  <div className={`pl-8 space-y-2`}>
                                    <p className={`text-xs font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'} uppercase mb-3`}>
                                      Line Items
                                    </p>
                                    {row.breakdown.map((item, idx) => (
                                      <div key={idx} className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                          <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                                          <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                                            {item.item}
                                          </span>
                                        </div>
                                        <div className="flex items-center gap-6">
                                          <span className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                                            {item.qty.toLocaleString()} × ${item.rate.toFixed(2)}
                                          </span>
                                          <span className={`text-sm font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'} w-24 text-right`}>
                                            ${item.cost.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                                          </span>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </td>
                              </tr>
                            )}
                          </React.Fragment>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Right Sidebar - Payment & Credits */}
              <div className="xl:col-span-1 space-y-6">
                {/* Payment Method */}
                <div className={`rounded-xl border p-6 transition-all shadow-sm ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}>
                  <h3 className={`text-sm font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    Payment Method
                  </h3>
                  <div className={`p-4 rounded-lg border ${isDark ? 'bg-gray-800/50 border-gray-700' : 'bg-gray-50 border-gray-200'}`}>
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded ${isDark ? 'bg-blue-600/10' : 'bg-blue-50'}`}>
                        <CreditCard className={`h-5 w-5 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
                      </div>
                      <div className="flex-1">
                        <p className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                          Visa
                        </p>
                        <p className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          •••• •••• •••• 4242
                        </p>
                        <p className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                          Expires 12/2027
                        </p>
                      </div>
                    </div>
                  </div>
                  <button
                    className={`
                      w-full mt-3 py-2 rounded-lg text-xs font-semibold transition-all border
                      ${isDark 
                        ? 'border-gray-700 text-gray-300 hover:bg-gray-800' 
                        : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                      }
                    `}
                  >
                    Update Payment Method
                  </button>
                </div>

                {/* Recent Invoices */}
                <div className={`rounded-xl border p-6 transition-all shadow-sm ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}>
                  <h3 className={`text-sm font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    Recent Invoices
                  </h3>
                  <div className="space-y-3">
                    {recentInvoices.map((invoice) => (
                      <div
                        key={invoice.id}
                        className={`p-3 rounded-lg border transition-all hover:shadow-sm ${
                          isDark ? 'bg-gray-800/30 border-gray-700 hover:bg-gray-800/50' : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <FileText className={`h-3.5 w-3.5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`} />
                            <span className={`text-xs font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                              {invoice.id}
                            </span>
                          </div>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                            invoice.status === 'Paid' 
                              ? isDark ? 'bg-green-600/20 text-green-400' : 'bg-green-100 text-green-700'
                              : isDark ? 'bg-yellow-600/20 text-yellow-400' : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {invoice.status}
                          </span>
                        </div>
                        <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                          {invoice.date}
                        </p>
                        <p className={`text-sm font-bold mt-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                          ${invoice.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                        </p>
                      </div>
                    ))}
                  </div>
                  <button
                    className={`
                      w-full mt-4 py-2 rounded-lg text-xs font-semibold transition-all border
                      ${isDark 
                        ? 'border-gray-700 text-gray-300 hover:bg-gray-800' 
                        : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                      }
                    `}
                  >
                    View All Invoices
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
    </div>
  );
};

const ViewBills: React.FC = () => <ViewBillsContent />;

export default ViewBills;
