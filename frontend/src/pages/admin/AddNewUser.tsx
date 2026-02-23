import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Briefcase, Building2, Hash, Users, Shield, Save, X } from 'lucide-react';
import { useAppSelector } from '@/store/hooks';

interface FormData {
  name: string;
  employeeId: string;
  departmentId: string;
  email: string;
  position: 'team_lead' | 'team_member';
  role: string;
}

const AddNewUserContent: React.FC = () => {
  const { isDark } = useAppSelector((s) => s.theme);
  const navigate = useNavigate();

  const [formData, setFormData] = useState<FormData>({
    name: '',
    employeeId: '',
    departmentId: '',
    email: '',
    position: 'team_member',
    role: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  // Department options
  const departments = [
    { id: 'FD-01', name: 'Flight Dynamics' },
    { id: 'PS-02', name: 'Propulsion Systems' },
    { id: 'AC-03', name: 'Avionics & Control' },
    { id: 'SI-04', name: 'Structural Integrity' },
  ];

  // Role options based on department
  const rolesByDepartment: Record<string, string[]> = {
    'FD-01': ['Trajectory Analyst', 'Aerodynamics Specialist'],
    'PS-02': ['Thermal Engineer', 'Fuel Systems Designer'],
    'AC-03': ['Embedded Systems Dev', 'Signal Processor'],
    'SI-04': ['Structural Analyst', 'Materials Engineer'],
  };

  // Handle input changes
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    
    // Clear role when department changes
    if (name === 'departmentId') {
      setFormData((prev) => ({ ...prev, [name]: value, role: '' }));
    } else if (name === 'position') {
      setFormData((prev) => ({ ...prev, [name]: value as 'team_lead' | 'team_member', role: '' }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    // Clear error for this field
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  // Validate email
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Validate employee ID format
  const validateEmployeeId = (id: string): boolean => {
    return /^VF-\d{4}$/.test(id);
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors: Partial<Record<keyof FormData, string>> = {};

    // Validate all fields
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!validateEmployeeId(formData.employeeId)) {
      newErrors.employeeId = 'Employee ID must be in format VF-XXXX (e.g., VF-2026)';
    }

    if (!formData.departmentId) {
      newErrors.departmentId = 'Department is required';
    }

    if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (formData.position === 'team_member' && !formData.role) {
      newErrors.role = 'Role is required for team members';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Submit logic here (e.g., API call)
    // TODO: Replace with actual API submission
    
    // Navigate back or show success message
    navigate('/admin/users');
  };

  // Handle cancel
  const handleCancel = () => {
    // Reset form data to initial state
    setFormData({
      name: '',
      employeeId: '',
      departmentId: '',
      email: '',
      position: 'team_member',
      role: '',
    });
    // Clear all errors
    setErrors({});
  };

  return (
    <div className="p-8">
        <div className="max-w-4xl mx-auto">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className={`text-3xl font-semibold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`} style={{ fontFamily: 'Inter, sans-serif' }}>
              Add New User
            </h1>
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`} style={{ fontFamily: 'Inter, sans-serif' }}>
              Create a new user account for Vyomfix aerospace team
            </p>
          </div>

          {/* Form Card */}
          <div className={`rounded-xl shadow-lg p-10 ${isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'}`}>
            <form onSubmit={handleSubmit}>
              <div className="space-y-7">
                {/* Name & Employee ID Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name Field */}
                  <div>
                    <label htmlFor="name" className={`flex items-center gap-2 text-sm font-semibold mb-2.5 ${isDark ? 'text-gray-200' : 'text-gray-700'}`} style={{ fontFamily: 'Inter, sans-serif' }}>
                      <User className="w-4 h-4" />
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter full name"
                      className={`w-full px-4 py-3 rounded-lg border transition-all focus:outline-none ${
                        errors.name
                          ? 'border-red-500 focus:ring-2 focus:ring-red-500 focus:border-red-500'
                          : isDark
                          ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500'
                          : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500'
                      }`}
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Employee ID Field */}
                  <div>
                    <label htmlFor="employeeId" className={`flex items-center gap-2 text-sm font-semibold mb-2.5 ${isDark ? 'text-gray-200' : 'text-gray-700'}`} style={{ fontFamily: 'Inter, sans-serif' }}>
                      <Hash className="w-4 h-4" />
                      Employee ID
                    </label>
                    <input
                      type="text"
                      id="employeeId"
                      name="employeeId"
                      value={formData.employeeId}
                      onChange={handleInputChange}
                      placeholder="VF-2026"
                      className={`w-full px-4 py-3 rounded-lg border transition-all focus:outline-none ${
                        errors.employeeId
                          ? 'border-red-500 focus:ring-2 focus:ring-red-500 focus:border-red-500'
                          : isDark
                          ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500'
                          : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500'
                      }`}
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    />
                    {errors.employeeId && (
                      <p className="text-red-500 text-sm mt-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>
                        {errors.employeeId}
                      </p>
                    )}
                    {!errors.employeeId && (
                      <p className={`text-xs mt-1.5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} style={{ fontFamily: 'Inter, sans-serif' }}>
                        Format: VF-XXXX (e.g., VF-2026)
                      </p>
                    )}
                  </div>
                </div>

                {/* Department & Email Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Department Field */}
                  <div>
                    <label htmlFor="departmentId" className={`flex items-center gap-2 text-sm font-semibold mb-2.5 ${isDark ? 'text-gray-200' : 'text-gray-700'}`} style={{ fontFamily: 'Inter, sans-serif' }}>
                      <Building2 className="w-4 h-4" />
                      Department
                    </label>
                    <select
                      id="departmentId"
                      name="departmentId"
                      value={formData.departmentId}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-lg border transition-all focus:outline-none ${
                        errors.departmentId
                          ? 'border-red-500 focus:ring-2 focus:ring-red-500 focus:border-red-500'
                          : isDark
                          ? 'bg-gray-700 border-gray-600 text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500'
                          : 'bg-white border-gray-300 text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500'
                      }`}
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      <option value="">Select department</option>
                      {departments.map((dept) => (
                        <option key={dept.id} value={dept.id}>
                          {dept.name} ({dept.id})
                        </option>
                      ))}
                    </select>
                    {errors.departmentId && (
                      <p className="text-red-500 text-sm mt-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>
                        {errors.departmentId}
                      </p>
                    )}
                  </div>

                  {/* Official Email Field */}
                  <div>
                    <label htmlFor="email" className={`flex items-center gap-2 text-sm font-semibold mb-2.5 ${isDark ? 'text-gray-200' : 'text-gray-700'}`} style={{ fontFamily: 'Inter, sans-serif' }}>
                      <Mail className="w-4 h-4" />
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="user@example.com"
                      className={`w-full px-4 py-3 rounded-lg border transition-all focus:outline-none ${
                        errors.email
                          ? 'border-red-500 focus:ring-2 focus:ring-red-500 focus:border-red-500'
                          : isDark
                          ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500'
                          : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500'
                      }`}
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Position Field */}
                <div>
                  <label className={`flex items-center gap-2 text-sm font-semibold mb-3 ${isDark ? 'text-gray-200' : 'text-gray-700'}`} style={{ fontFamily: 'Inter, sans-serif' }}>
                    <Shield className="w-4 h-4" />
                    Position
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <label className={`flex items-center justify-center gap-2 px-6 py-4 rounded-lg border cursor-pointer transition-all ${
                        formData.position === 'team_lead'
                          ? isDark
                            ? 'bg-indigo-600 border-indigo-500 text-white shadow-md'
                            : 'bg-indigo-600 border-indigo-600 text-white shadow-md'
                          : isDark
                          ? 'bg-gray-700 border-gray-600 text-gray-300 hover:border-indigo-500'
                          : 'bg-white border-gray-300 text-gray-700 hover:border-indigo-400'
                      }`} style={{ fontFamily: 'Inter, sans-serif' }}>
                      <input
                        type="radio"
                        name="position"
                        value="team_lead"
                        checked={formData.position === 'team_lead'}
                        onChange={handleInputChange}
                        className="sr-only"
                      />
                      <Users className="w-5 h-5" />
                      <span className="font-medium">Team Lead</span>
                    </label>

                    <label className={`flex items-center justify-center gap-2 px-6 py-4 rounded-lg border cursor-pointer transition-all ${
                        formData.position === 'team_member'
                          ? isDark
                            ? 'bg-indigo-600 border-indigo-500 text-white shadow-md'
                            : 'bg-indigo-600 border-indigo-600 text-white shadow-md'
                          : isDark
                          ? 'bg-gray-700 border-gray-600 text-gray-300 hover:border-indigo-500'
                          : 'bg-white border-gray-300 text-gray-700 hover:border-indigo-400'
                      }`} style={{ fontFamily: 'Inter, sans-serif' }}>
                      <input
                        type="radio"
                        name="position"
                        value="team_member"
                        checked={formData.position === 'team_member'}
                        onChange={handleInputChange}
                        className="sr-only"
                      />
                      <User className="w-5 h-5" />
                      <span className="font-medium">Team Member</span>
                    </label>
                  </div>
                </div>

                {/* Dynamic Role Field - Only shown for Team Member */}
                {formData.position === 'team_member' && formData.departmentId && (
                  <div className="animate-fadeIn">
                    <label htmlFor="role" className={`flex items-center gap-2 text-sm font-semibold mb-2.5 ${isDark ? 'text-gray-200' : 'text-gray-700'}`} style={{ fontFamily: 'Inter, sans-serif' }}>
                      <Briefcase className="w-4 h-4" />
                      Role
                    </label>
                    <select
                      id="role"
                      name="role"
                      value={formData.role}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-lg border transition-all focus:outline-none ${
                        errors.role
                          ? 'border-red-500 focus:ring-2 focus:ring-red-500 focus:border-red-500'
                          : isDark
                          ? 'bg-gray-700 border-gray-600 text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500'
                          : 'bg-white border-gray-300 text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500'
                      }`}
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      <option value="">Select role</option>
                      {rolesByDepartment[formData.departmentId]?.map((role) => (
                        <option key={role} value={role}>
                          {role}
                        </option>
                      ))}
                    </select>
                    {errors.role && (
                      <p className="text-red-500 text-sm mt-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>
                        {errors.role}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className={`flex items-center gap-4 mt-10 pt-8 border-t ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
                <button
                  type="submit"
                  className="flex items-center gap-2 px-8 py-3.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 active:bg-indigo-800 transition-all font-semibold shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  <Save className="w-5 h-5" />
                  Save User
                </button>
                
                <button
                  type="button"
                  onClick={handleCancel}
                  className={`flex items-center gap-2 px-8 py-3.5 rounded-lg transition-all font-semibold ${
                      isDark
                        ? 'text-gray-300 hover:bg-gray-700 border border-gray-600'
                        : 'text-gray-700 hover:bg-gray-100 border border-gray-300'
                    }`}
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  <X className="w-5 h-5" />
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
    </div>
  );
};

const AddNewUser: React.FC = () => {
  return <AddNewUserContent />;
};

export default AddNewUser;
