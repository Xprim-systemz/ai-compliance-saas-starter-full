export type Answer = Record<string, any>;
export type Finding = { code: string; severity: 'low'|'med'|'high'; message: string; refs: string[] };

export function scoreGdprBaseline(a: Answer){
  const findings: Finding[] = [];
  const dsar = a['dsar.process'] === true; // can org handle DSRs within 1 month?
  if (!dsar) findings.push({ code: 'GDPR-DSAR-001', severity: 'high', message: 'No DSAR handling within statutory timeframe.', refs: ['GDPR Art.12–23'] });

  const dpoNeededNoAppointed = a['dpo.required'] && !a['dpo.appointed'];
  if (dpoNeededNoAppointed) findings.push({ code: 'GDPR-DPO-002', severity: 'med', message: 'DPO required but not appointed.', refs: ['GDPR Art.37–39'] });

  const records = a['records.processing'] === true; // RoPA
  if (!records) findings.push({ code: 'GDPR-ROPA-003', severity: 'high', message: 'Records of processing not maintained.', refs: ['GDPR Art.30'] });

  const lawfulBases = Array.isArray(a['lawful.bases']) ? a['lawful.bases'].length>0 : !!a['lawful.bases'];
  if (!lawfulBases) findings.push({ code: 'GDPR-LAW-004', severity: 'high', message: 'No lawful bases documented per purpose.', refs: ['GDPR Art.6, 9'] });

  const score = Math.max(0, 100 - findings.filter(f=>f.severity==='high').length*20 - findings.filter(f=>f.severity==='med').length*10);
  return { score, findings };
}

export function classifyAiAct(a: Answer){
  // Minimal heuristic aligned to EU AI Act risk taxonomy
  const useCase = (a['ai.use.case']||'').toLowerCase();
  const sector = (a['sector']||'').toLowerCase();
  const biometric = !!a['ai.biometric.identification'];
  const critical = ['medical','transport','employment','credit','law enforcement'].some(k=>useCase.includes(k) || sector.includes(k));
  if (a['ai.social.scoring']) return { risk: 'UNACCEPTABLE', basis: 'Prohibited social scoring' };
  if (biometric || critical) return { risk: 'HIGH', basis: 'Annex III categories likely' };
  if (a['ai.emotion.recognition'] || a['ai.chatbot.customer']) return { risk: 'LIMITED', basis: 'Transparency obligations' };
  return { risk: 'MINIMAL', basis: 'General‑purpose/minimal risk' };
}
