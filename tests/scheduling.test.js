import test from 'node:test';
import assert from 'node:assert/strict';
import {computeCardState} from '../src/lib/algorithms/scheduling.js';
test('SM-2 first success schedules one day',()=>{const s=computeCardState([{id:'1',cardId:'c',grade:4,reviewedAtEpochDay:100,opId:'a'}],'c','sm2',100);assert.equal(s.intervalDays,1);assert.equal(s.dueDate,101);});
test('Leitner advances through configured intervals',()=>{const log=[3,4,5].map((grade,i)=>({id:String(i),cardId:'c',grade,reviewedAtEpochDay:10+i,opId:String(i)}));const s=computeCardState(log,'c','leitner',10);assert.equal(s.box,4);assert.equal(s.intervalDays,7);});
test('voided reviews are ignored',()=>{const s=computeCardState([{id:'1',cardId:'c',grade:1,reviewedAtEpochDay:10,opId:'a',voided:true}],'c','sm2',10);assert.equal(s.intervalDays,0);});
