import { useCallback, useEffect, useState } from 'react';

const QUOTES_URL = 'https://dummyjson.com/quotes/random';

export default function App() {
  const [quote, setQuote] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const loadQuote = useCallback(async (signal) => {
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch(QUOTES_URL, { signal });
      if (!response.ok) {
        throw new Error(`The quote service returned ${response.status}.`);
      }

      const data = await response.json();
      if (typeof data.quote !== 'string' || typeof data.author !== 'string') {
        throw new Error('The quote service returned an unexpected response.');
      }

      setQuote({ text: data.quote, author: data.author });
    } catch (requestError) {
      if (requestError.name !== 'AbortError') {
        setError('A quote could not be loaded. Check your connection and try again.');
      }
    } finally {
      if (!signal?.aborted) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadQuote(controller.signal);
    return () => controller.abort();
  }, [loadQuote]);

  return (
    <main className="page-shell">
      <section className="quote-app" aria-labelledby="page-title">
        <h1 id="page-title">Random Quote Generator</h1>

        <article className="quote-card" aria-busy={isLoading}>
          <div className="quote-content" aria-live="polite" aria-atomic="true">
            {quote ? (
              <>
                <blockquote>{quote.text}</blockquote>
                <p className="quote-author">— {quote.author}</p>
                {error && <p className="inline-error" role="status">{error}</p>}
              </>
            ) : error ? (
              <p className="error-message" role="status">{error}</p>
            ) : (
              <p className="loading-message" role="status">Loading a quote…</p>
            )}
          </div>

          <button className="new-quote-button" type="button" onClick={() => loadQuote()} disabled={isLoading}>
            {isLoading && <span className="spinner" aria-hidden="true" />}
            {isLoading ? 'Loading' : 'New Quote'}
          </button>
        </article>
      </section>
    </main>
  );
}
