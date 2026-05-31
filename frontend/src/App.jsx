import { useState } from 'react';
import { fetchRecommendations } from './api/recommendations';
import { INITIAL_FORM } from './constants/formOptions';
import { RecommendationForm, RecommendationResults } from './components/RecommendationPage';
import './App.css';

function App() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const data = await fetchRecommendations(form);
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="hero">
        <div className="hero-content">
          <p className="eyebrow">Car Dekho</p>
          <h1>Find the right car for your needs</h1>
          <p className="subtitle">
            Enter your preferences and get personalized car recommendations scored out of 100%.
          </p>
        </div>
      </header>

      <main className="container">
        <RecommendationForm
          form={form}
          onChange={handleChange}
          onSubmit={handleSubmit}
          loading={loading}
        />

        {error && <div className="error-banner">{error}</div>}

        <RecommendationResults result={result} />
      </main>
    </div>
  );
}

export default App;
