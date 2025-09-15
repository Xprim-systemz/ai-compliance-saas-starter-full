'use client';
import { useState } from 'react';

const gdprQs = [
 {k:'records.processing', label:'Maintain Records of Processing (RoPA)?', t:'bool'},
 {k:'lawful.bases', label:'Lawful bases documented?', t:'bool'},
 {k:'dsar.process', label:'Can fulfill DSRs within 1 month?', t:'bool'},
 {k:'dpo.required', label:'DPO required?', t:'bool'},
 {k:'dpo.appointed', label:'DPO appointed?', t:'bool'},
];

export default function Dashboard(){
  const [ans,setAns]=useState<any>({});
  const [res,setRes]=useState<any>(null);
  const set = (k:string,v:any)=> setAns((s:any)=>({...s,[k]:v}));
  const score=()=>{ // local scoring mirrors backend
    const highs:any[]=[]; const meds:any[]=[];
    if(!ans['records.processing']) highs.push('Missing RoPA');
    if(!ans['lawful.bases']) highs.push('No lawful bases per purpose');
    if(!ans['dsar.process']) highs.push('DSR process missing');
    if(ans['dpo.required'] && !ans['dpo.appointed']) meds.push('DPO missing');
    const score = Math.max(0,100-highs.length*20-meds.length*10);
    setRes({score, highs, meds});
  };
  return (
    <div>
      <h2 style={{ fontSize: 20, fontWeight: 600 }}>GDPR Baseline Assessment</h2>
      <p style={{ opacity: 0.7, fontSize: 12, marginBottom: 16 }}>This tool provides guidance, not legal advice.</p>
      <div style={{ display: 'grid', gap: 12 }}>
        {gdprQs.map(q=> (
          <div key={q.k} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', border:'1px solid #ddd', borderRadius:12, padding:12 }}>
            <label style={{ fontWeight: 500 }}>{q.label}</label>
            <input type="checkbox" checked={!!ans[q.k]} onChange={e=>set(q.k,e.target.checked)} />
          </div>
        ))}
        <button onClick={score} style={{ padding:'8px 14px', borderRadius:10, border:'1px solid #222', background:'#111', color:'#fff' }}>Score</button>
        {res && (
          <div style={{ marginTop: 12, border:'1px solid #eee', borderRadius:12, padding:12 }}>
            <p style={{ fontWeight: 500 }}>Score: {res.score}/100</p>
            {res.highs.length>0 && <p style={{ marginTop: 8 }}>High risks: {res.highs.join(', ')}</p>}
            {res.meds.length>0 && <p style={{ marginTop: 8 }}>Medium risks: {res.meds.join(', ')}</p>}
          </div>
        )}
      </div>
    </div>
  );
}
