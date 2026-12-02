/* import { useState } from 'react';
import { useRouter } from 'next/router';

export default function IntelligibilityPage() {
  const router = useRouter();
  const { participantId } = router.query;

  const [scores, setScores] = useState({});
  const [intelligibilityScore, setIntelligibilityScore] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);

  const words = [
    { word: 'Bloodshed', audio: '/audio/intelligibility/Copie de bloodshed.wav' },
    { word: 'Brotherhood', audio: '/audio/intelligibility/Copie de brotherhood.wav' },
    { word: 'Emilio', audio: '/audio/intelligibility/Copie de emilio.wav' },
    { word: 'Feather', audio: '/audio/intelligibility/Copie de feather.wav' },
    { word: 'Fishing', audio: '/audio/intelligibility/Copie de fishing.wav' },
    { word: 'Foxtrot', audio: '/audio/intelligibility/Copie de foxtrot.wav' },
    { word: 'Needlepoint', audio: '/audio/intelligibility/Copie de needlepoint.wav' },
    { word: 'November', audio: '/audio/intelligibility/Copie de november.wav' },
    { word: 'Number', audio: '/audio/intelligibility/Copie de number.wav' },
    { word: 'Nuremberg', audio: '/audio/intelligibility/Copie de nuremberg.wav' },
    { word: 'Paragraph', audio: '/audio/intelligibility/Copie de paragraph.wav' },
    { word: 'Pennyworth', audio: '/audio/intelligibility/Copie de pennyworth.wav' },
    { word: 'Schoolyard', audio: '/audio/intelligibility/Copie de schoolyard.wav' },
    { word: 'Sentence', audio: '/audio/intelligibility/Copie de sentence.wav' },
    { word: 'Seven', audio: '/audio/intelligibility/Copie de seven.wav' },
    { word: 'Sharpshooter', audio: '/audio/intelligibility/Copie de sharpshooter.wav' }
  ];

  const handleScore = (wordIndex, score) => {
    setScores(prev => ({
      ...prev,
      [wordIndex]: score
    }));
  };

  const handleSubmit = async () => {
    if (!participantId) {
      alert('Participant information is missing. Please try again.');
      return;
    }

    if (words.some((_, index) => scores[index] === undefined)) {
      alert('Please evaluate all words before submitting.');
      return;
    }

    const correctWords = Object.values(scores).filter(
      score => score === 1
    ).length;

    const score = correctWords / words.length;

    setSaving(true);

    try {
      const response = await fetch('/api/save-intelligibility', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          participantId,
          speakerId: 'ALL',
          intelligibilityScore: score
        })
      });

      if (!response.ok) {
        throw new Error('Failed to save intelligibility score.');
      }

      setIntelligibilityScore(score);
      setSubmitted(true);
    } catch (error) {
      console.error('Error saving intelligibility:', error);
      alert('Unable to save your evaluation. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      style={{
        backgroundColor: '#024',
        color: 'white',
        minHeight: '100vh',
        padding: '2rem'
      }}
    >
      <h1 style={{ textAlign: 'center' }}>
        Word Intelligibility Test
      </h1>

      {submitted ? (
        <div
          style={{
            textAlign: 'center',
            marginTop: '3rem'
          }}
        >
          <h2>Thank you for participating!</h2>
          <p>Your evaluation has been saved successfully.</p>
          <p>
            Overall intelligibility score:{' '}
            <strong>
              {(intelligibilityScore * 100).toFixed(0)}%
            </strong>
          </p>
        </div>
      ) : (
        <>
          <p
            style={{
              textAlign: 'center',
              fontSize: '1rem',
              maxWidth: '800px',
              margin: '1rem auto 2rem'
            }}
          >
            You will hear three words. Listen to each audio sample
            and indicate whether you correctly understood the word.
            The target word is displayed on the screen.
            <br /><br />
            <strong>1 = Correctly understood</strong>
            <br />
            <strong>0 = Not correctly understood</strong>
            <br /><br />
            Please evaluate every word before submitting your
            answers.
          </p>

          {words.map((item, index) => (
            <div
              key={item.word}
              style={{
                backgroundColor: '#135',
                padding: '1rem',
                borderRadius: '10px',
                margin: '0 auto 1.5rem',
                maxWidth: '800px'
              }}
            >
              <h2>
                Word {index + 1}: {item.word}
              </h2>

              <audio
                controls
                src={item.audio}
                style={{
                  width: '100%',
                  maxWidth: '400px',
                  display: 'block',
                  margin: '1rem auto'
                }}
              />

              <div style={{ textAlign: 'center' }}>
                <p>Did you correctly understand the word?</p>

                <button
                  type="button"
                  onClick={() => handleScore(index, 1)}
                  style={{
                    backgroundColor:
                      scores[index] === 1 ? '#4CAF50' : '#777',
                    color: 'white',
                    padding: '0.7rem 1.5rem',
                    margin: '0.5rem',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer'
                  }}
                >
                  1 — Yes
                </button>

                <button
                  type="button"
                  onClick={() => handleScore(index, 0)}
                  style={{
                    backgroundColor:
                      scores[index] === 0 ? '#d9534f' : '#777',
                    color: 'white',
                    padding: '0.7rem 1.5rem',
                    margin: '0.5rem',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer'
                  }}
                >
                  0 — No
                </button>

                <p>
                  {scores[index] === undefined
                    ? 'Not evaluated yet'
                    : scores[index] === 1
                    ? 'Answer: Correctly understood'
                    : 'Answer: Not correctly understood'}
                </p>
              </div>
            </div>
          ))}

          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={saving}
              style={{
                backgroundColor: saving ? '#777' : '#4CAF50',
                color: 'white',
                padding: '1rem 2rem',
                fontSize: '1.2rem',
                border: 'none',
                borderRadius: '10px',
                cursor: saving ? 'not-allowed' : 'pointer'
              }}
            >
              {saving ? 'Submitting...' : 'Submit Evaluation'}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
 */
 
 
 
import { useState } from 'react';
import { useRouter } from 'next/router';

export default function IntelligibilityPage() {
  const router = useRouter();
  const { participantId } = router.query;

  const [scores, setScores] = useState({});
  const [intelligibilityScore, setIntelligibilityScore] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);

  const words = [
    { word: 'Bloodshed', audio: '/audio/intelligibility/Copie de bloodshed.wav' },
    { word: 'Brotherhood', audio: '/audio/intelligibility/Copie de brotherhood.wav' },
    { word: 'Emilio', audio: '/audio/intelligibility/Copie de emilio.wav' },
    { word: 'Feather', audio: '/audio/intelligibility/Copie de feather.wav' },
    { word: 'Fishing', audio: '/audio/intelligibility/Copie de fishing.wav' },
    { word: 'Foxtrot', audio: '/audio/intelligibility/Copie de foxtrot.wav' },
    { word: 'Needlepoint', audio: '/audio/intelligibility/Copie de needlepoint.wav' },
    { word: 'November', audio: '/audio/intelligibility/Copie de november.wav' },
    { word: 'Number', audio: '/audio/intelligibility/Copie de number.wav' },
    { word: 'Nuremberg', audio: '/audio/intelligibility/Copie de nuremberg.wav' },
    { word: 'Paragraph', audio: '/audio/intelligibility/Copie de paragraph.wav' },
    { word: 'Pennyworth', audio: '/audio/intelligibility/Copie de pennyworth.wav' },
    { word: 'Schoolyard', audio: '/audio/intelligibility/Copie de schoolyard.wav' },
    { word: 'Sentence', audio: '/audio/intelligibility/Copie de sentence.wav' },
    { word: 'Seven', audio: '/audio/intelligibility/Copie de seven.wav' },
    { word: 'Sharpshooter', audio: '/audio/intelligibility/Copie de sharpshooter.wav' }
  ];

  const handleScore = (wordIndex, score) => {
    setScores(prev => ({
      ...prev,
      [wordIndex]: Number(score)
    }));
  };

  const handleSubmit = async () => {
    if (!participantId) {
      alert('Participant information is missing. Please try again.');
      return;
    }

    if (words.some((_, index) => scores[index] === undefined)) {
      alert('Please evaluate all words before submitting.');
      return;
    }

    // Mean intelligibility score (0–100)
    const totalScore = Object.values(scores).reduce(
      (sum, score) => sum + score,
      0
    );

    const meanScore = totalScore / words.length;

    // Normalize to 0–1 for compatibility with the existing API
    const normalizedScore = meanScore / 100;

    // Individual word scores
    const wordScores = words.map((item, index) => ({
      word: item.word,
      score: scores[index]
    }));

    setSaving(true);

    try {
      const response = await fetch('/api/save-intelligibility', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          participantId,
          speakerId: 'ALL',
          intelligibilityScore: normalizedScore,
          wordScores
        })
      });

      if (!response.ok) {
        throw new Error('Failed to save intelligibility score.');
      }

      setIntelligibilityScore(meanScore);
      setSubmitted(true);

    } catch (error) {
      console.error('Error saving intelligibility:', error);
      alert('Unable to save your evaluation. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      style={{
        backgroundColor: '#024',
        color: 'white',
        minHeight: '100vh',
        padding: '2rem'
      }}
    >
      <h1 style={{ textAlign: 'center' }}>
        Word Intelligibility Test
      </h1>

      {submitted ? (
        <div
          style={{
            textAlign: 'center',
            marginTop: '3rem'
          }}
        >
          <h2>Thank you for participating!</h2>

          <p>Your evaluation has been saved successfully.</p>

          <p>
            Overall perceived intelligibility score:{' '}
            <strong>
              {intelligibilityScore.toFixed(1)}%
            </strong>
          </p>
        </div>
      ) : (
        <>
          <p
            style={{
              textAlign: 'center',
              fontSize: '1rem',
              maxWidth: '800px',
              margin: '1rem auto 2rem',
              lineHeight: '1.7'
            }}
          >
            You will hear 16 words. Listen carefully to each audio
            sample and rate how much of the spoken word you can
            understand using the slider.

            <br /><br />

            <strong>0% = Not understood</strong>
            <br />
            <strong>50% = Partially understood</strong>
            <br />
            <strong>100% = Fully understood</strong>

            <br /><br />

            Please evaluate all words before submitting your answers.
          </p>

          {words.map((item, index) => (
            <div
              key={item.word}
              style={{
                backgroundColor: '#135',
                padding: '1.5rem',
                borderRadius: '10px',
                margin: '0 auto 1.5rem',
                maxWidth: '800px'
              }}
            >
              <h2 style={{ textAlign: 'center' }}>
                Word {index + 1}: {item.word}
              </h2>

              <audio
                controls
                src={item.audio}
                style={{
                  width: '100%',
                  maxWidth: '400px',
                  display: 'block',
                  margin: '1rem auto'
                }}
              />

              <div
                style={{
                  maxWidth: '550px',
                  margin: '1.5rem auto',
                  textAlign: 'center'
                }}
              >
                <p style={{ fontSize: '1.05rem' }}>
                  How intelligible was the word?
                </p>

                <h2
                  style={{
                    fontSize: '2rem',
                    color: '#8ee6a1',
                    margin: '0.8rem 0'
                  }}
                >
                  {scores[index] === undefined
                    ? '50%'
                    : `${scores[index]}%`}
                </h2>

                <input
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value={scores[index] ?? 50}
                  onChange={e =>
                    handleScore(index, e.target.value)
                  }
                  style={{
                    width: '100%',
                    cursor: 'pointer',
                    accentColor: '#4CAF50'
                  }}
                />

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.85rem',
                    marginTop: '0.5rem'
                  }}
                >
                  <span>0% — Not understood</span>
                  <span>100% — Fully understood</span>
                </div>

                <p
                  style={{
                    marginTop: '1rem',
                    color: scores[index] === undefined
                      ? '#ffcc80'
                      : '#8ee6a1'
                  }}
                >
                  {scores[index] === undefined
                    ? 'Please move the slider to evaluate this word.'
                    : 'Evaluation recorded.'}
                </p>
              </div>
            </div>
          ))}

          <div
            style={{
              textAlign: 'center',
              marginTop: '2rem'
            }}
          >
            <p>
              Evaluated words: {Object.keys(scores).length} / {words.length}
            </p>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={saving}
              style={{
                backgroundColor: saving ? '#777' : '#4CAF50',
                color: 'white',
                padding: '1rem 2rem',
                fontSize: '1.2rem',
                border: 'none',
                borderRadius: '10px',
                cursor: saving ? 'not-allowed' : 'pointer'
              }}
            >
              {saving ? 'Submitting...' : 'Submit Evaluation'}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
