import React from 'react';
import { Plus, X, User, Building2, Rocket, Briefcase, UserPlus, DollarSign, TrendingUp, Calendar, Upload } from 'lucide-react';
import { useAppSelector } from '@/store/hooks';

interface CreateProjectModalProps {
  onClose: () => void;
}

const CreateProjectModal: React.FC<CreateProjectModalProps> = ({ onClose }) => {
  const { isDark } = useAppSelector((s) => s.theme);

  const inputCls = `w-full px-4 py-3 rounded-lg border transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
    isDark ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400'
  }`;
  const selectCls = `w-full px-4 py-3 rounded-lg border transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
    isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'
  }`;
  const labelCls = `flex items-center gap-2 text-base font-semibold mb-2.5 ${isDark ? 'text-gray-200' : 'text-gray-700'}`;
  const sectionTitle = `text-xl font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`;

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-40 transition-opacity" onClick={onClose} />

      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className={`w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl shadow-2xl ${isDark ? 'bg-gray-800' : 'bg-white'}`}>

          {/* Header */}
          <div className={`sticky top-0 z-10 px-8 py-6 border-b ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <div className="flex items-center justify-between">
              <h3 className={`text-2xl font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Create New Project</h3>
              <button onClick={onClose} className={`p-2 rounded-lg transition-colors ${isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}>
                <X className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`} />
              </button>
            </div>
          </div>

          {/* Form */}
          <div className="p-8">
            <form className="space-y-7">

              {/* Basic Information */}
              <div>
                <h4 className={sectionTitle}>Basic Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className={labelCls}><Briefcase className="w-4 h-4" /> Project Name</label>
                    <input type="text" placeholder="Enter project name in CAPS" className={`${inputCls} uppercase`} />
                  </div>
                  <div>
                    <label className={labelCls}><User className="w-4 h-4" /> Project Lead</label>
                    <input type="text" placeholder="Enter project lead name" className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}><Building2 className="w-4 h-4" /> Department</label>
                    <select className={selectCls}>
                      <option value="">Select department</option>
                      <option value="FD-01">Flight Dynamics</option>
                      <option value="PS-02">Propulsion Systems</option>
                      <option value="AC-03">Avionics &amp; Control</option>
                      <option value="SI-04">Structural Integrity</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelCls}><Rocket className="w-4 h-4" /> Mission Type</label>
                    <select className={selectCls}>
                      <option value="">Select mission type</option>
                      <option value="satellite">Satellite Launch</option>
                      <option value="deep-space">Deep Space Research</option>
                      <option value="avionics">Avionics Testing</option>
                      <option value="propulsion">Propulsion Development</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className={labelCls}><Upload className="w-4 h-4" /> Project Image</label>
                    <input
                      type="file"
                      accept="image/*"
                      className={`${inputCls} ${
                        isDark
                          ? 'file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-indigo-600 file:text-white file:cursor-pointer hover:file:bg-indigo-700'
                          : 'file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-indigo-600 file:text-white file:cursor-pointer hover:file:bg-indigo-700'
                      }`}
                    />
                    <p className={`text-sm mt-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                      Upload a representative image for the project (recommended size: 400x300px)
                    </p>
                  </div>
                </div>
              </div>

              {/* Resource Allocation */}
              <div>
                <h4 className={sectionTitle}>Resource Allocation</h4>
                <div>
                  <label className={labelCls}><UserPlus className="w-4 h-4" /> Team Members</label>
                  <select multiple className={`${selectCls} h-32`}>
                    <option value="1">Dr. Rajesh Kumar - Flight Dynamics</option>
                    <option value="2">Dr. Priya Sharma - Avionics</option>
                    <option value="3">Vikram Singh - Propulsion Engineer</option>
                    <option value="4">Ananya Iyer - Structural Analyst</option>
                    <option value="5">Amit Patel - Aerodynamics Specialist</option>
                  </select>
                  <p className={`text-sm mt-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Hold Ctrl/Cmd to select multiple members</p>
                </div>
              </div>

              {/* Financials */}
              <div>
                <h4 className={sectionTitle}>Financials</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className={labelCls}><DollarSign className="w-4 h-4" /> Initial Budget</label>
                    <input type="number" placeholder="Enter initial budget" className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}><TrendingUp className="w-4 h-4" /> Allocated Credits</label>
                    <input type="number" placeholder="Enter allocated credits" className={inputCls} />
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div>
                <h4 className={sectionTitle}>Timeline</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className={labelCls}><Calendar className="w-4 h-4" /> Initiation Date</label>
                    <input type="date" className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}><Rocket className="w-4 h-4 text-green-500" /> Expected Completion Date</label>
                    <input type="date" className={inputCls} />
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className={`flex items-center gap-4 pt-6 border-t ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
                <button
                  type="submit"
                  className="flex items-center gap-2 px-8 py-3.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 active:bg-indigo-800 transition-all font-semibold shadow-md hover:shadow-lg"
                >
                  <Plus className="w-5 h-5" /> Create Project
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className={`flex items-center gap-2 px-8 py-3.5 rounded-lg transition-all font-semibold border ${
                    isDark ? 'text-gray-300 hover:bg-gray-700 border-gray-600' : 'text-gray-700 hover:bg-gray-100 border-gray-300'
                  }`}
                >
                  <X className="w-5 h-5" /> Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateProjectModal;
