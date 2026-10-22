'use client';

import { useState } from 'react';

export default function SurveyForm() {
  const [formData, setFormData] = useState({
    postcode: '',
    transportMethod: '',
    benefitLevel: '',
    experience: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const response = await fetch('/api/survey', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit survey.');
      }

      setIsSuccess(true);
      setFormData({ postcode: '', transportMethod: '', benefitLevel: '', experience: '' });
    } catch (err: any) {
      setErrorMsg(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div style={{ background: 'rgba(14,124,123,0.1)', border: '1px solid rgba(14,124,123,0.4)', borderRadius: '8px', padding: '3rem 2rem', textAlign: 'center' }}>
        <i className="ti ti-check" aria-hidden="true" style={{ fontSize: '3rem', color: '#5ECFCE', marginBottom: '1rem', display: 'block' }}></i>
        <h3 style={{ fontFamily: 'Georgia, serif', fontSize: '1.5rem', color: 'white', marginBottom: '0.75rem' }}>Thank You!</h3>
        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.05rem', margin: 0 }}>Your response has been securely recorded and will support our application.</p>
        <button 
          onClick={() => setIsSuccess(false)}
          style={{ marginTop: '2rem', background: 'transparent', color: '#E8A020', border: '1px solid #E8A020', padding: '0.5rem 1.25rem', borderRadius: '4px', cursor: 'pointer' }}
        >
          Submit another response
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '8px', padding: '2rem' }}>
      {errorMsg && (
        <div style={{ background: 'rgba(255,0,0,0.1)', border: '1px solid rgba(255,0,0,0.3)', color: '#ffb3b3', padding: '1rem', borderRadius: '4px', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
          {errorMsg}
        </div>
      )}
      
      <div style={{ marginBottom: '1.5rem' }}>
        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)', marginBottom: '0.5rem' }}>Your postcode (optional)</label>
        <input 
          type="text" 
          value={formData.postcode}
          onChange={(e) => setFormData({ ...formData, postcode: e.target.value })}
          placeholder="e.g. ME4 3ED" 
          style={{ width: '100%', padding: '0.8rem 1rem', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.18)', borderRadius: '4px', color: 'white', fontSize: '1rem' }}
        />
      </div>
      
      <div style={{ marginBottom: '1.5rem' }}>
        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)', marginBottom: '0.5rem' }}>How do you get to a pharmacy?</label>
        <select 
          value={formData.transportMethod}
          onChange={(e) => setFormData({ ...formData, transportMethod: e.target.value })}
          style={{ width: '100%', padding: '0.8rem 1rem', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.18)', borderRadius: '4px', color: 'white', fontSize: '1rem' }}
        >
          <option value="" style={{ color: '#0D2B45' }}>Select an option</option>
          <option value="I drive" style={{ color: '#0D2B45' }}>I drive</option>
          <option value="I take public transport" style={{ color: '#0D2B45' }}>I take public transport</option>
          <option value="I find it very difficult" style={{ color: '#0D2B45' }}>I find it very difficult</option>
        </select>
      </div>
      
      <div style={{ marginBottom: '1.5rem' }}>
        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)', marginBottom: '0.5rem' }}>Would a pharmacy at Dockside benefit you?</label>
        <select 
          value={formData.benefitLevel}
          onChange={(e) => setFormData({ ...formData, benefitLevel: e.target.value })}
          style={{ width: '100%', padding: '0.8rem 1rem', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.18)', borderRadius: '4px', color: 'white', fontSize: '1rem' }}
        >
          <option value="" style={{ color: '#0D2B45' }}>Select an option</option>
          <option value="Yes — significantly" style={{ color: '#0D2B45' }}>Yes — significantly</option>
          <option value="Yes — it would be convenient" style={{ color: '#0D2B45' }}>Yes — it would be convenient</option>
          <option value="Possibly" style={{ color: '#0D2B45' }}>Possibly</option>
          <option value="No" style={{ color: '#0D2B45' }}>No</option>
         
        </select>
      </div>
      
      <div style={{ marginBottom: '2rem' }}>
        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)', marginBottom: '0.5rem' }}>Share your experience (optional)</label>
        <textarea 
          rows={4} 
          value={formData.experience}
          onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
          placeholder="Tell us about any difficulties accessing pharmacy services in Chatham..." 
          style={{ width: '100%', padding: '0.8rem 1rem', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.18)', borderRadius: '4px', color: 'white', fontSize: '1rem', resize: 'vertical' }}
        ></textarea>
      </div>
      
      <button 
        type="submit" 
        disabled={isSubmitting}
        style={{ width: '100%', background: isSubmitting ? '#a87a22' : '#E8A020', color: '#0D2B45', padding: '1rem', border: 'none', borderRadius: '4px', fontSize: '1.1rem', fontWeight: 600, cursor: isSubmitting ? 'not-allowed' : 'pointer', transition: 'background 0.2s' }}
      >
        {isSubmitting ? 'Sending...' : 'Submit your response'}
      </button>
      
      <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', textAlign: 'center', margin: '1rem 0 0 0' }}>Confidential. Your details will not be shared with third parties.</p>
    </form>
  );
}
