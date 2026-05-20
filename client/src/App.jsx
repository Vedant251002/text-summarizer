import { useState } from 'react';

const LENGTH_OPTIONS = [
  { value: 'short', label: 'Short (1-2 sentences)' },
  { value: 'medium', label: 'Medium (3-5 sentences)' },
  { value: 'detailed', label: 'Detailed (full paragraph)' },
];

export default function App() {
  const [text, setText] = useState('');
  const [length, setLength] = useState('medium');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setResult(null);
    setLoading(true);

    try {
      const res = await fetch('/api/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, length }),
      });

      const data = await res.json();

      if (!data.success) {
        setError(data.errors?.join(', ') || data.error || 'Something went wrong');
      } else {
        setResult(data.data);
      }
    } catch {
      setError('Failed to connect to server');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (result?.summary) {
      navigator.clipboard.writeText(result.summary);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Text Summarizer</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="text-input" className="block text-sm font-medium text-gray-700 mb-1">
            Paste your text
          </label>
          <textarea
            id="text-input"
            rows={8}
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Paste a long paragraph here (min 50 characters)..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <p className="text-xs text-gray-500 mt-1">{text.length} characters</p>
        </div>

        <div>
          <label htmlFor="length-select" className="block text-sm font-medium text-gray-700 mb-1">
            Summary length
          </label>
          <select
            id="length-select"
            value={length}
            onChange={(e) => setLength(e.target.value)}
            className="border border-gray-300 rounded-lg p-2"
          >
            {LENGTH_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          disabled={loading || text.length < 50}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Summarizing...' : 'Summarize'}
        </button>
      </form>

      {error && (
        <div role="alert" className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700">
          {error}
        </div>
      )}

      {result && (
        <div className="mt-6 p-4 bg-white border border-gray-200 rounded-lg shadow-sm">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-lg font-semibold text-gray-800">Summary</h2>
            <button
              onClick={copyToClipboard}
              className="text-sm text-blue-600 hover:text-blue-800"
            >
              Copy
            </button>
          </div>
          <p className="text-gray-700 leading-relaxed">{result.summary}</p>
          <div className="mt-3 flex gap-4 text-xs text-gray-500">
            <span>Original: {result.originalWordCount} words</span>
            <span>Summary: {result.summaryWordCount} words</span>
            <span>Reduced by {result.reductionPercentage}%</span>
          </div>
        </div>
      )}
    </div>
  );
}
