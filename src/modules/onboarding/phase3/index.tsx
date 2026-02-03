import { useState, ChangeEvent, FormEvent } from 'react';

interface Phase3Props {
  onComplete: (data: {
    dbHost: string;
    dbPort: string;
    dbName: string;
    dbUser: string;
    dbPassword: string;
  }) => void;
  onPrev: () => void;
  isSubmitting?: boolean;
  error?: string | null;
}

const Phase3 = ({ onComplete, onPrev, isSubmitting = false, error = null }: Phase3Props) => {
  const [formData, setFormData] = useState({
    dbHost: '',
    dbPort: '',
    dbName: '',
    dbUser: '',
    dbPassword: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [testingConnection, setTestingConnection] = useState(false);
  const [connectionResult, setConnectionResult] = useState<{
    success: boolean;
    message: string;
  } | null>(null);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    // Clear connection result when user changes any field
    setConnectionResult(null);
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.dbHost.trim()) {
      newErrors.dbHost = 'Database host is required';
    }
    
    if (!formData.dbPort.trim()) {
      newErrors.dbPort = 'Port is required';
    } else if (!/^\d+$/.test(formData.dbPort)) {
      newErrors.dbPort = 'Port must be a number';
    }
    
    if (!formData.dbName.trim()) {
      newErrors.dbName = 'Database name is required';
    }
    
    if (!formData.dbUser.trim()) {
      newErrors.dbUser = 'Database user is required';
    }
    
    if (!formData.dbPassword.trim()) {
      newErrors.dbPassword = 'Password is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onComplete(formData);
    }
  };

  const handleTestConnection = async () => {
    // Validate first
    if (!validateForm()) {
      return;
    }

    setTestingConnection(true);
    setConnectionResult(null);

    try {
      const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';
      const response = await fetch(`${API_BASE_URL}/api/dealers/test-connection`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      setConnectionResult({
        success: result.success,
        message: result.success ? result.message : result.error,
      });
    } catch (err) {
      setConnectionResult({
        success: false,
        message: 'Failed to test connection. Please check your network.',
      });
    } finally {
      setTestingConnection(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <a href="#home" className="inline-block mb-8">
              <h1 className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">Carrie</h1>
            </a>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Database Connection
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Securely connect your inventory database
            </p>
          </div>

          {/* Security Notice */}
          <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-6 mb-8">
            <div className="flex items-start">
              <svg className="w-6 h-6 text-green-600 dark:text-green-400 mr-3 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
              </svg>
              <div>
                <h4 className="font-semibold text-green-900 dark:text-green-300 mb-2">Your Data is Safe</h4>
                <p className="text-green-800 dark:text-green-200">
                  We use <strong>read-only credentials</strong> and encrypt all connection details. 
                  Your database is never modified, and connections are secured with industry-standard encryption.
                </p>
              </div>
            </div>
          </div>

          {/* Setup Instructions */}
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6 mb-8">
            <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-4 flex items-center">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"></path>
              </svg>
              Before You Start
            </h4>
            <div className="space-y-3 text-sm text-blue-800 dark:text-blue-200">
              <div className="flex items-start">
                <span className="font-bold mr-2">1.</span>
                <div>
                  <strong>Create a read-only database user</strong> - This user should only have SELECT permissions on your inventory tables.
                </div>
              </div>
              <div className="flex items-start">
                <span className="font-bold mr-2">2.</span>
                <div>
                  <strong>Allow network access</strong> - If your database is behind a firewall, you'll need to whitelist our IP addresses. Contact us at <a href="mailto:support@carrie.com" className="underline">support@carrie.com</a> for the list.
                </div>
              </div>
              <div className="flex items-start">
                <span className="font-bold mr-2">3.</span>
                <div>
                  <strong>Test your connection</strong> - Verify the credentials work before submitting. We'll attempt to connect during approval.
                </div>
              </div>
            </div>
            
            <details className="mt-4">
              <summary className="cursor-pointer font-semibold text-blue-900 dark:text-blue-300 hover:text-blue-700 dark:hover:text-blue-200">
                → Show me how to create a read-only user
              </summary>
              <div className="mt-3 space-y-3 text-sm">
                <div className="bg-white dark:bg-gray-800 p-3 rounded border border-blue-200 dark:border-blue-700">
                  <p className="font-semibold mb-2">MySQL / MariaDB:</p>
                  <pre className="bg-gray-100 dark:bg-gray-900 p-2 rounded text-xs overflow-x-auto">
{`CREATE USER 'carrie_readonly'@'%' IDENTIFIED BY 'secure_password';
GRANT SELECT ON inventory_db.* TO 'carrie_readonly'@'%';
FLUSH PRIVILEGES;`}
                  </pre>
                </div>
                <div className="bg-white dark:bg-gray-800 p-3 rounded border border-blue-200 dark:border-blue-700">
                  <p className="font-semibold mb-2">PostgreSQL:</p>
                  <pre className="bg-gray-100 dark:bg-gray-900 p-2 rounded text-xs overflow-x-auto">
{`CREATE USER carrie_readonly WITH PASSWORD 'secure_password';
GRANT CONNECT ON DATABASE inventory_db TO carrie_readonly;
GRANT USAGE ON SCHEMA public TO carrie_readonly;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO carrie_readonly;`}
                  </pre>
                </div>
                <div className="bg-white dark:bg-gray-800 p-3 rounded border border-blue-200 dark:border-blue-700">
                  <p className="font-semibold mb-2">SQL Server:</p>
                  <pre className="bg-gray-100 dark:bg-gray-900 p-2 rounded text-xs overflow-x-auto">
{`CREATE LOGIN carrie_readonly WITH PASSWORD = 'secure_password';
USE inventory_db;
CREATE USER carrie_readonly FOR LOGIN carrie_readonly;
ALTER ROLE db_datareader ADD MEMBER carrie_readonly;`}
                  </pre>
                </div>
              </div>
            </details>
          </div>

          {/* Form Card */}
          <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 md:p-12 transition-colors">
            {/* Error Message */}
            {error && (
              <div className="mb-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
                <div className="flex items-start">
                  <svg className="w-5 h-5 text-red-600 dark:text-red-400 mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"></path>
                  </svg>
                  <p className="text-sm text-red-800 dark:text-red-200">{error}</p>
                </div>
              </div>
            )}
            
            <div className="space-y-6">
              {/* Database Host */}
              <div>
                <label htmlFor="dbHost" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Database Host *
                </label>
                <input
                  type="text"
                  id="dbHost"
                  name="dbHost"
                  value={formData.dbHost}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg border ${
                    errors.dbHost 
                      ? 'border-red-500 dark:border-red-400' 
                      : 'border-gray-300 dark:border-gray-600'
                  } bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition font-mono text-sm`}
                  placeholder="db.example.com or 192.168.1.100"
                />
                {errors.dbHost && (
                  <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.dbHost}</p>
                )}
              </div>

              {/* Database Port */}
              <div>
                <label htmlFor="dbPort" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Port *
                </label>
                <input
                  type="text"
                  id="dbPort"
                  name="dbPort"
                  value={formData.dbPort}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg border ${
                    errors.dbPort 
                      ? 'border-red-500 dark:border-red-400' 
                      : 'border-gray-300 dark:border-gray-600'
                  } bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition font-mono text-sm`}
                  placeholder="3306"
                />
                {errors.dbPort && (
                  <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.dbPort}</p>
                )}
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  Common ports: MySQL (3306), PostgreSQL (5432), SQL Server (1433)
                </p>
              </div>

              {/* Database Name */}
              <div>
                <label htmlFor="dbName" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Database Name *
                </label>
                <input
                  type="text"
                  id="dbName"
                  name="dbName"
                  value={formData.dbName}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg border ${
                    errors.dbName 
                      ? 'border-red-500 dark:border-red-400' 
                      : 'border-gray-300 dark:border-gray-600'
                  } bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition font-mono text-sm`}
                  placeholder="inventory_db"
                />
                {errors.dbName && (
                  <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.dbName}</p>
                )}
              </div>

              {/* Database User */}
              <div>
                <label htmlFor="dbUser" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Read-Only User *
                </label>
                <input
                  type="text"
                  id="dbUser"
                  name="dbUser"
                  value={formData.dbUser}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg border ${
                    errors.dbUser 
                      ? 'border-red-500 dark:border-red-400' 
                      : 'border-gray-300 dark:border-gray-600'
                  } bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition font-mono text-sm`}
                  placeholder="carrie_readonly"
                />
                {errors.dbUser && (
                  <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.dbUser}</p>
                )}
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  Please create a dedicated read-only user for Carrie
                </p>
              </div>

              {/* Database Password */}
              <div>
                <label htmlFor="dbPassword" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Password *
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="dbPassword"
                    name="dbPassword"
                    value={formData.dbPassword}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 pr-12 rounded-lg border ${
                      errors.dbPassword 
                        ? 'border-red-500 dark:border-red-400' 
                        : 'border-gray-300 dark:border-gray-600'
                    } bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition font-mono text-sm`}
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
                  >
                    {showPassword ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"></path>
                      </svg>
                    ) : (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                      </svg>
                    )}
                  </button>
                </div>
                {errors.dbPassword && (
                  <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.dbPassword}</p>
                )}
              </div>

              {/* Test Connection Button */}
              <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 mt-6">
                <div className="flex items-start">
                  <div className="flex-1">
                    <p className="text-sm text-yellow-800 dark:text-yellow-200">
                      <strong>Test your connection first!</strong> Make sure these credentials work before submitting.
                    </p>
                    <button
                      type="button"
                      onClick={handleTestConnection}
                      disabled={testingConnection}
                      className="mt-2 px-4 py-2 bg-yellow-600 dark:bg-yellow-500 text-white rounded-lg hover:bg-yellow-700 dark:hover:bg-yellow-600 transition text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {testingConnection ? (
                        <>
                          <svg className="inline-block w-4 h-4 mr-2 animate-spin" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Testing...
                        </>
                      ) : (
                        <>
                          <svg className="inline-block w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                          </svg>
                          Test Connection
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Connection Test Result */}
            {connectionResult && (
              <div className={`mt-4 rounded-lg p-4 ${
                connectionResult.success 
                  ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
                  : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
              }`}>
                <div className="flex items-start">
                  {connectionResult.success ? (
                    <svg className="w-5 h-5 text-green-600 dark:text-green-400 mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                    </svg>
                  ) : (
                    <svg className="w-5 h-5 text-red-600 dark:text-red-400 mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"></path>
                    </svg>
                  )}
                  <p className={`text-sm ${
                    connectionResult.success 
                      ? 'text-green-800 dark:text-green-200'
                      : 'text-red-800 dark:text-red-200'
                  }`}>
                    {connectionResult.message}
                  </p>
                </div>
              </div>
            )}

            {/* Warning */}
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 mt-6">
              <div className="flex items-start">
                <svg className="w-5 h-5 text-yellow-600 dark:text-yellow-400 mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd"></path>
                </svg>
                <p className="text-sm text-yellow-800 dark:text-yellow-200">
                  <strong>Test your connection first!</strong> Make sure these credentials work with read-only SELECT permissions before submitting.
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <button 
                type="button"
                onClick={onPrev}
                disabled={isSubmitting}
                className="flex-1 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 px-8 py-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 transition font-semibold text-lg border-2 border-gray-300 dark:border-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg className="inline-block w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 17l-5-5m0 0l5-5m-5 5h12"></path>
                </svg>
                Previous
              </button>
              <button 
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-indigo-600 dark:bg-indigo-500 text-white px-8 py-4 rounded-lg hover:bg-indigo-700 dark:hover:bg-indigo-600 transition font-semibold text-lg shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <svg className="inline-block w-5 h-5 mr-2 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Submitting...
                  </>
                ) : (
                  <>
                    Complete Setup
                    <svg className="inline-block w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Progress Indicator */}
          <div className="mt-8 flex justify-center items-center space-x-2">
            <div className="w-3 h-3 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
            <div className="w-3 h-3 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
            <div className="w-3 h-3 bg-indigo-600 dark:bg-indigo-400 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export { Phase3 };
