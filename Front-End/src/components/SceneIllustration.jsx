import { useEffect, useState } from 'react';
import { Activity, ScanFace, ShieldCheck, Fingerprint } from 'lucide-react';

const stages = [
  { label: 'Camera ready', detail: 'Waiting for a student', percent: 12 },
  { label: 'Face detected', detail: 'Face located in camera view', percent: 32 },
  { label: 'Feature scanning', detail: 'Analyzing facial landmarks', percent: 58 },
  { label: 'Identity verified', detail: 'Matching registered face template', percent: 82 },
  { label: 'Attendance marked', detail: 'Student presence verified', percent: 100 },
];

export default function SceneIllustration() {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setStage(current => (current + 1) % stages.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="visual-panel" aria-label="Animated face recognition demonstration">
      <img className="scene-art" src="/login-scene.png" alt="" />
      <div className="scene-shade" />
      <div className="scene-brand">
        <span className="brand-pulse"><ScanFace size={18}/></span>
        <span>SMART ATTENDANCE</span>
        <span className="brand-live"><i/> DEMO ACTIVE</span>
      </div>

      {/* Moving detection frame around the illustrated student */}
      <div className={`student-detection stage-${stage}`} aria-hidden="true">
        <i/><i/><i/><i/>
        <span>FACE DETECTED</span>
      </div>

      {/* Camera lens glow and scanning beam */}
      <div className="camera-lens-glow" aria-hidden="true"/>
      <div className="camera-sweep" aria-hidden="true"/>

      {/* Animated interface layered over the monitor in the reference artwork */}
      <div className={`monitor-overlay stage-${stage}`}>
        <div className="monitor-topline">
          <span><i/> LIVE FACE ANALYSIS</span>
          <b>● LIVE</b>
        </div>
        <div className="monitor-target">
          <div className="monitor-corners"><i/><i/><i/><i/></div>
          <svg viewBox="0 0 160 170" className="monitor-wireface" aria-hidden="true">
            <path d="M80 12 C43 12 25 43 31 88 C36 128 58 151 80 155 C102 151 124 128 129 88 C135 43 117 12 80 12Z"/>
            <path d="M48 66 Q63 54 75 67 M85 67 Q98 54 112 66 M63 108 Q80 120 97 108 M80 18 L80 148 M32 86 L128 86 M46 42 L113 132 M114 42 L47 132"/>
            <circle cx="61" cy="78" r="3"/><circle cx="99" cy="78" r="3"/><circle cx="80" cy="96" r="2.5"/>
          </svg>
          <div className="monitor-scanline"/>
          <div className="landmark-points"><i/><i/><i/><i/><i/><i/><i/><i/></div>
        </div>
        <div className="monitor-result">
          <span className="result-dot"/>
          <div><strong>{stages[stage].label}</strong><small>{stages[stage].detail}</small></div>
          <b>{stages[stage].percent}%</b>
        </div>
        <div className="monitor-progress"><span style={{width:`${stages[stage].percent}%`}}/></div>
      </div>

      <div className="scene-caption">
        <span><Activity size={14}/> AI-powered face verification</span>
        <span><ShieldCheck size={14}/> Physical laboratory attendance</span>
      </div>
      <div className="stage-dots" aria-label="Animation stages">
        {stages.map((item, index) => (
          <button key={item.label} type="button" onClick={() => setStage(index)}
            className={stage === index ? 'active' : ''} aria-label={`Show ${item.label}`}
            title={item.label}/>
        ))}
      </div>
    </section>
  );
}
