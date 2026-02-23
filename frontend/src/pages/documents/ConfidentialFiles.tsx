import React, { useState } from 'react';
import { useAppSelector } from '@/store/hooks';
import { Lock, Upload, Download, Trash2, AlertCircle } from 'lucide-react';

type Stored = { id: string; name: string; encrypted: string; iv: string; salt: string; uploadedAt: string };

const toBase64 = (buf: ArrayBuffer | ArrayBufferLike | Uint8Array) => {
  if (buf instanceof Uint8Array) {
    return btoa(String.fromCharCode(...buf));
  }
  return btoa(String.fromCharCode(...new Uint8Array(buf as ArrayBuffer)));
};
const fromBase64 = (b64: string) => Uint8Array.from(atob(b64), c => c.charCodeAt(0));

async function deriveKey(pass: string, salt: ArrayBuffer) {
  const enc = new TextEncoder();
  const keyMaterial = await window.crypto.subtle.importKey('raw', enc.encode(pass), { name: 'PBKDF2' }, false, ['deriveKey']);
  return window.crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' },
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

const ConfidentialFiles: React.FC = () => {
  const { isDark } = useAppSelector((s) => s.theme);
  const [files, setFiles] = useState<Stored[]>([]);
  const [pass, setPass] = useState('');
  const [status, setStatus] = useState<string | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleDeleteFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
    setStatus(null);
  };

  const handleUpload: React.ChangeEventHandler<HTMLInputElement> = async (e) => {
    const f = e.target.files?.[0];
    if (!f || !pass.trim()) {
      setStatus(pass.trim() ? 'No file selected' : 'Please enter a passphrase first');
      return;
    }
    
    setStatus('🔐 Encrypting file...');
    try {
      const array = await f.arrayBuffer();
      const salt = window.crypto.getRandomValues(new Uint8Array(16));
      const iv = window.crypto.getRandomValues(new Uint8Array(12));
      const key = await deriveKey(pass, salt.buffer);
      const encrypted = await window.crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, array);

      const id = `${Date.now()}`;
      setFiles(prev => [{ id, name: f.name, encrypted: toBase64(encrypted), iv: toBase64(iv), salt: toBase64(salt), uploadedAt: new Date().toISOString() }, ...prev]);
      setStatus('✓ File encrypted and stored successfully');
      setTimeout(() => setStatus(null), 3000);
    } catch (err) {
      setStatus('✗ Encryption failed - please try again');
    }
    e.currentTarget.value = '';
  };

  const handleDownload = async (item: Stored) => {
    setStatus('🔓 Decrypting file...');
    try {
      const salt = fromBase64(item.salt).buffer;
      const key = await deriveKey(pass, salt as ArrayBuffer);
      const iv = fromBase64(item.iv);
      const cipher = fromBase64(item.encrypted).buffer;
      const decrypted = await window.crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, cipher);
      const blob = new Blob([decrypted]);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = item.name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setStatus('✓ Download started');
      setTimeout(() => setStatus(null), 2000);
    } catch (err) {
      setStatus('✗ Decryption failed - check your passphrase');
    }
  };

  return (
    <div className={`min-h-screen ${isDark ? 'bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950' : 'bg-gradient-to-br from-gray-50 via-white to-gray-50'}`}>
      <div className="max-w-5xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="flex justify-center mb-4">
            <div className={`p-3 rounded-2xl ${isDark ? 'bg-amber-600/10 border border-amber-600/20' : 'bg-amber-100/50 border border-amber-200'}`}>
              <Lock className="h-8 w-8 text-amber-600" />
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-3 bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">Confidential Files</h1>
          <p className={`text-lg max-w-2xl mx-auto ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Encrypt files directly in your browser with military-grade AES-256-GCM encryption. Only you control the encryption key.</p>
        </div>

        {/* Security Info Banner */}
        <div className={`rounded-2xl p-6 mb-8 border-l-4 ${isDark ? 'bg-amber-900/20 border-l-amber-600 border border-amber-800/30' : 'bg-amber-50/50 border-l-amber-600 border border-amber-200'}`}>
          <div className="flex items-start gap-3">
            <AlertCircle className={`h-5 w-5 flex-shrink-0 mt-0.5 ${isDark ? 'text-amber-400' : 'text-amber-600'}`} />
            <div>
              <p className={`font-semibold ${isDark ? 'text-amber-300' : 'text-amber-900'}`}>🔐 Zero-Knowledge Encryption</p>
              <p className={`text-sm mt-1 ${isDark ? 'text-amber-200/80' : 'text-amber-800'}`}>Files are encrypted locally in your browser (AES-256-GCM). Your passphrase is never sent to our servers. Data is stored in-memory and cleared on page refresh.</p>
            </div>
          </div>
        </div>

        {/* Security Panel */}
        <div className={`rounded-3xl p-8 sm:p-10 shadow-2xl backdrop-blur-sm mb-8 ${isDark ? 'bg-gray-900/80 border border-gray-800/50 shadow-black/50' : 'bg-white/80 border border-gray-100 shadow-amber-100/50'}`}>
          <div className="space-y-6">
            {/* Passphrase Input */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className={`block text-sm font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Encryption Passphrase <span className="text-red-500">*</span></label>
                <span className={`text-xs ${pass.length >= 8 ? isDark ? 'text-green-400' : 'text-green-600' : isDark ? 'text-amber-400' : 'text-amber-600'}`}>{pass.length} chars</span>
              </div>
              <input
                placeholder="Enter a strong passphrase (8+ characters recommended)"
                type="password"
                value={pass}
                onChange={e => setPass(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-1 ${isDark ? 'bg-gray-800/50 border border-gray-700/50 text-white placeholder-gray-500 focus:ring-offset-gray-900' : 'bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:ring-offset-white'}`}
              />
              <div className={`flex items-start gap-2 text-xs ${pass.length >= 8 ? isDark ? 'text-green-300' : 'text-green-700' : isDark ? 'text-amber-300' : 'text-amber-700'}`}>
                <span>💡</span>
                <p>Keep your passphrase safe. Without it, encrypted files cannot be recovered. Use a mix of letters, numbers, and symbols.</p>
              </div>
            </div>

            {/* File Upload Area */}
            <div className="space-y-2">
              <label className={`block text-sm font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Select File to Encrypt</label>
              <button 
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className={`w-full flex items-center justify-center border-2 border-dashed rounded-2xl p-10 transition-all cursor-pointer group ${isDark ? 'border-gray-600 hover:border-amber-500 hover:bg-amber-600/5' : 'border-gray-300 hover:border-amber-500 hover:bg-amber-50'}`}>
                <div className="flex flex-col items-center gap-3 text-center">
                  <div className={`p-3 rounded-xl transition-all group-hover:scale-110 ${isDark ? 'bg-amber-600/10 group-hover:bg-amber-600/20' : 'bg-amber-100/50 group-hover:bg-amber-100'}`}>
                    <Upload className="h-6 w-6 text-amber-600" />
                  </div>
                  <div>
                    <p className={`font-semibold ${isDark ? 'text-gray-200 group-hover:text-amber-400' : 'text-gray-700 group-hover:text-amber-600'}`}>Click to upload or drag and drop</p>
                    <p className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Any file up to 100MB</p>
                  </div>
                </div>
              </button>
              <input 
                ref={fileInputRef}
                type="file" 
                onChange={handleUpload} 
                className="hidden" 
              />
            </div>

            {/* Status Message */}
            {status && (
              <div className={`flex items-start gap-3 p-4 rounded-xl animate-in fade-in slide-in-from-top-2 duration-300 border ${status.includes('✗') ? isDark ? 'bg-red-900/20 border-red-800/50 text-red-300' : 'bg-red-50 border-red-200 text-red-700' : status.includes('✓') ? isDark ? 'bg-green-900/20 border-green-800/50 text-green-300' : 'bg-green-50 border-green-200 text-green-700' : isDark ? 'bg-blue-900/20 border-blue-800/50 text-blue-300' : 'bg-blue-50 border-blue-200 text-blue-700'}`}>
                <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <p className="text-sm font-medium">{status}</p>
              </div>
            )}
          </div>
        </div>

        {/* Files List */}
        <div className={`rounded-3xl shadow-2xl backdrop-blur-sm overflow-hidden ${isDark ? 'bg-gray-900/80 border border-gray-800/50 shadow-black/50' : 'bg-white/80 border border-gray-100 shadow-amber-100/50'}`}>
          <div className={`px-6 sm:px-8 py-4 border-b ${isDark ? 'bg-gray-800/50 border-gray-700/50' : 'bg-gradient-to-r from-gray-50 to-white border-gray-200'}`}>
            <div className="flex items-center justify-between">
              <h3 className={`text-base font-bold flex items-center gap-2 ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>
                <Lock className="h-4 w-4 text-amber-600" />
                Encrypted Files
                <span className={`ml-2 px-2.5 py-0.5 rounded-full text-xs font-bold ${isDark ? 'bg-amber-600/20 text-amber-300' : 'bg-amber-100 text-amber-700'}`}>{files.length}</span>
              </h3>
            </div>
          </div>
          <div className="overflow-x-auto">
            {files.length > 0 ? (
              <table className="w-full">
                <thead>
                  <tr className={`border-b ${isDark ? 'border-gray-700/50' : 'border-gray-100'}`}>
                    <th className={`px-6 sm:px-8 py-4 text-left text-sm font-bold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Filename</th>
                    <th className={`hidden sm:table-cell px-6 py-4 text-left text-sm font-bold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Uploaded</th>
                    <th className={`px-6 sm:px-8 py-4 text-right text-sm font-bold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {files.map((f) => (
                    <tr key={f.id} className={`transition-all hover:scale-[1.01] ${isDark ? 'hover:bg-gray-800/50' : 'hover:bg-amber-50/50'}`}>
                      <td className="px-6 sm:px-8 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg ${isDark ? 'bg-amber-600/10' : 'bg-amber-100/50'}`}>
                            <Lock className="h-4 w-4 text-amber-600" />
                          </div>
                          <div className="flex flex-col min-w-0">
                            <span className="text-sm font-semibold truncate">{f.name}</span>
                            <span className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Encrypted with AES-256</span>
                          </div>
                        </div>
                      </td>
                      <td className={`hidden sm:table-cell px-6 py-4 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{new Date(f.uploadedAt).toLocaleDateString()}</td>
                      <td className="px-6 sm:px-8 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button onClick={() => handleDownload(f)} className={`p-2.5 rounded-lg transition-all duration-200 hover:scale-110 ${isDark ? 'bg-gray-800 hover:bg-green-600/20 text-gray-400 hover:text-green-400' : 'bg-gray-100 hover:bg-green-100 text-gray-600 hover:text-green-600'}`} title="Download">
                            <Download className="h-4 w-4" />
                          </button>
                          <button onClick={() => handleDeleteFile(f.id)} className={`p-2.5 rounded-lg transition-all duration-200 hover:scale-110 ${isDark ? 'bg-gray-800 hover:bg-red-600/20 text-gray-400 hover:text-red-400' : 'bg-gray-100 hover:bg-red-100 text-gray-600 hover:text-red-600'}`} title="Delete">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="px-6 sm:px-8 py-16 text-center">
                <div className="flex flex-col items-center gap-4">
                  <div className={`p-4 rounded-2xl ${isDark ? 'bg-gray-800/50' : 'bg-gray-100'}`}>
                    <Lock className={`h-10 w-10 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                  </div>
                  <div>
                    <p className={`font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>No encrypted files uploaded</p>
                    <p className={`text-sm mt-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Upload a file above to get started with encryption</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfidentialFiles;
