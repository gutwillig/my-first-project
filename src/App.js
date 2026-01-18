import React, { useState } from 'react';
import './App.css';

function App() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    leagueName: '',
    numManagers: '',
    entryFee: '',
    riskTolerance: ''
  });

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const updateField = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className="App">
      <div style={styles.container}>
        <div style={styles.progressBar}>
          <div style={{...styles.progress, width: `${(step / 4) * 100}%`}}></div>
        </div>
        
        <h1 style={styles.title}>League Fund Setup</h1>
        <p style={styles.subtitle}>Step {step} of 4</p>

        {step === 1 && (
          <div style={styles.stepContent}>
            <h2>League Details</h2>
            <input
              style={styles.input}
              type="text"
              placeholder="League Name"
              value={formData.leagueName}
              onChange={(e) => updateField('leagueName', e.target.value)}
            />
            <input
              style={styles.input}
              type="number"
              placeholder="Number of Managers"
              value={formData.numManagers}
              onChange={(e) => updateField('numManagers', e.target.value)}
            />
            <button style={styles.button} onClick={nextStep}>Next</button>
          </div>
        )}

        {step === 2 && (
          <div style={styles.stepContent}>
            <h2>Entry Fee</h2>
            <p style={styles.description}>How much will each manager pay?</p>
            <div style={styles.inputWrapper}>
              <span style={styles.dollarSign}>$</span>
              <input
                style={styles.inputWithDollar}
                type="number"
                placeholder="100"
                value={formData.entryFee}
                onChange={(e) => updateField('entryFee', e.target.value)}
              />
            </div>
            {formData.entryFee && formData.numManagers && (
              <p style={styles.totalFund}>
                Total Fund: ${formData.entryFee * formData.numManagers}
              </p>
            )}
            <div style={styles.buttonGroup}>
              <button style={styles.buttonSecondary} onClick={prevStep}>Back</button>
              <button style={styles.button} onClick={nextStep}>Next</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div style={styles.stepContent}>
            <h2>Investment Strategy</h2>
            <p style={styles.description}>Choose your league's risk tolerance</p>
            
            <div 
              style={formData.riskTolerance === 'low' ? {...styles.riskCard, ...styles.riskCardSelected} : styles.riskCard}
              onClick={() => updateField('riskTolerance', 'low')}
            >
              <h3>🛡️ Low Risk</h3>
              <p>Money Market Accounts</p>
              <span style={styles.returnRate}>~4-5% APY</span>
            </div>

            <div 
              style={formData.riskTolerance === 'medium' ? {...styles.riskCard, ...styles.riskCardSelected} : styles.riskCard}
              onClick={() => updateField('riskTolerance', 'medium')}
            >
              <h3>📊 Medium Risk</h3>
              <p>Diversified ETFs (VOO, VTI)</p>
              <span style={styles.returnRate}>~8-10% avg annual</span>
            </div>

            <div 
              style={formData.riskTolerance === 'high' ? {...styles.riskCard, ...styles.riskCardSelected} : styles.riskCard}
              onClick={() => updateField('riskTolerance', 'high')}
            >
              <h3>🚀 High Risk</h3>
              <p>Sector ETFs & Growth Assets</p>
              <span style={styles.returnRate}>~12-15%+ potential</span>
            </div>

            <div style={styles.buttonGroup}>
              <button style={styles.buttonSecondary} onClick={prevStep}>Back</button>
              <button style={styles.button} onClick={nextStep}>Next</button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div style={styles.stepContent}>
            <h2>✅ Review & Confirm</h2>
            <div style={styles.summary}>
              <div style={styles.summaryRow}>
                <span>League:</span>
                <strong>{formData.leagueName}</strong>
              </div>
              <div style={styles.summaryRow}>
                <span>Managers:</span>
                <strong>{formData.numManagers}</strong>
              </div>
              <div style={styles.summaryRow}>
                <span>Entry Fee:</span>
                <strong>${formData.entryFee}</strong>
              </div>
              <div style={styles.summaryRow}>
                <span>Total Fund:</span>
                <strong>${formData.entryFee * formData.numManagers}</strong>
              </div>
              <div style={styles.summaryRow}>
                <span>Strategy:</span>
                <strong>{formData.riskTolerance?.toUpperCase()} Risk</strong>
              </div>
            </div>
            <p style={styles.note}>
              💡 League members will vote to approve this investment strategy
            </p>
            <div style={styles.buttonGroup}>
              <button style={styles.buttonSecondary} onClick={prevStep}>Back</button>
              <button style={styles.buttonPrimary}>Create League Fund</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '600px',
    margin: '50px auto',
    padding: '40px',
    backgroundColor: '#1a1a1a',
    borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(139, 92, 246, 0.2)'
  },
  progressBar: {
    width: '100%',
    height: '8px',
    backgroundColor: '#333',
    borderRadius: '4px',
    marginBottom: '30px'
  },
  progress: {
    height: '100%',
    backgroundColor: '#8b5cf6',
    borderRadius: '4px',
    transition: 'width 0.3s ease'
  },
  title: {
    color: 'white',
    marginBottom: '5px'
  },
  subtitle: {
    color: '#a0a0a0',
    marginBottom: '30px'
  },
  stepContent: {
    textAlign: 'left',
    color: 'white'
  },
  description: {
    color: '#a0a0a0',
    marginBottom: '20px'
  },
  input: {
    width: '100%',
    padding: '12px',
    marginBottom: '15px',
    fontSize: '16px',
    border: '2px solid #333',
    borderRadius: '6px',
    boxSizing: 'border-box',
    backgroundColor: '#0a0a0a',
    color: 'white'
  },
  inputWrapper: {
    position: 'relative',
    marginBottom: '15px'
  },
  dollarSign: {
    position: 'absolute',
    left: '12px',
    top: '12px',
    fontSize: '16px',
    color: '#a0a0a0'
  },
  inputWithDollar: {
    width: '100%',
    padding: '12px 12px 12px 25px',
    fontSize: '16px',
    border: '2px solid #333',
    borderRadius: '6px',
    boxSizing: 'border-box',
    backgroundColor: '#0a0a0a',
    color: 'white'
  },
  totalFund: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#8b5cf6',
    marginBottom: '20px'
  },
  riskCard: {
    border: '2px solid #333',
    borderRadius: '8px',
    padding: '20px',
    marginBottom: '15px',
    cursor: 'pointer',
    transition: 'all 0.2s',
    backgroundColor: '#0a0a0a'
  },
  riskCardSelected: {
    borderColor: '#8b5cf6',
    backgroundColor: '#1a1a2e'
  },
  returnRate: {
    color: '#a0a0a0',
    fontSize: '14px'
  },
  summary: {
    backgroundColor: '#0a0a0a',
    padding: '20px',
    borderRadius: '8px',
    marginBottom: '20px'
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '10px 0',
    borderBottom: '1px solid #333'
  },
  note: {
    backgroundColor: '#2d1f4e',
    padding: '12px',
    borderRadius: '6px',
    marginBottom: '20px',
    fontSize: '14px',
    color: '#d4b8ff'
  },
  buttonGroup: {
    display: 'flex',
    gap: '10px',
    marginTop: '20px'
  },
  button: {
    flex: 1,
    padding: '12px 24px',
    fontSize: '16px',
    backgroundColor: '#8b5cf6',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer'
  },
  buttonSecondary: {
    flex: 1,
    padding: '12px 24px',
    fontSize: '16px',
    backgroundColor: '#333',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer'
  },
  buttonPrimary: {
    width: '100%',
    padding: '12px 24px',
    fontSize: '16px',
    backgroundColor: '#8b5cf6',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold'
  }
};

export default App;