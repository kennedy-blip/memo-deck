export const GRADE = Object.freeze({ AGAIN: 1, HARD: 3, GOOD: 4, EASY: 5 });
export function computeCardState(reviewLog, cardId, method = 'sm2', epoch = 0) {
  const entries = reviewLog.filter(x => x.cardId === cardId && !x.voided).sort((a,b) => a.reviewedAtEpochDay-b.reviewedAtEpochDay || String(a.opId).localeCompare(String(b.opId)) || String(a.id).localeCompare(String(b.id)));
  let repetitions = 0, intervalDays = 0, easeFactor = 2.5, box = 1;
  for (const entry of entries) { const q=Number(entry.grade); if(method==='leitner'){box=q<3?1:Math.min(5,box+1);intervalDays=[1,2,4,7,15][box-1];} else {if(q<3){repetitions=0;intervalDays=1;}else{repetitions++;intervalDays=repetitions===1?1:repetitions===2?6:Math.max(1,Math.round(intervalDays*easeFactor));}easeFactor=Math.max(1.3,easeFactor+(0.1-(5-q)*(0.08+(5-q)*0.02)));}}
  const dueDate=entries.length?entries[entries.length-1].reviewedAtEpochDay+intervalDays:epoch;
  return {repetitions,intervalDays,easeFactor:Number(easeFactor.toFixed(2)),box,dueDate};
}
