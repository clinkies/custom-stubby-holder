import test from 'node:test';
import assert from 'node:assert/strict';
import {installFormFeedback} from '../form-feedback.js';
function fixture(){let handler;const status={textContent:''};const button={disabled:false,textContent:'Send my quote request'};const form={querySelector:s=>s==='[data-submit-status]'?status:button,addEventListener:(_,fn)=>handler=fn,setAttribute:(k,v)=>form[k]=v};let delayed;installFormFeedback(form,fn=>{delayed=fn;});return {form,status,button,submit:()=>handler(),delay:()=>delayed()};}
test('immediately acknowledges submission and blocks duplicate clicks',()=>{const x=fixture();x.submit();assert.equal(x.button.disabled,true);assert.match(x.button.textContent,/Sending/);assert.match(x.status.textContent,/verification/i);assert.equal(x.form['aria-busy'],'true');assert.doesNotMatch(x.status.textContent,/success|received/i);});
test('slow submission gives useful guidance without claiming success or retrying',()=>{const x=fixture();x.submit();x.delay();assert.match(x.status.textContent,/longer/i);assert.match(x.status.textContent,/email|WhatsApp/);assert.equal(x.button.disabled,true);assert.doesNotMatch(x.status.textContent,/successfully|received/i);});
