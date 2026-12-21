import test from "node:test";
import assert from "node:assert/strict";

function median(values) {
  const a=[...values].sort((x,y)=>x-y);
  return a.length ? a[Math.floor(a.length/2)] : 0;
}
function rfmSegment(score) {
  return score>=13?"Champions":score>=10?"Loyal":score>=7?"Potential":score>=5?"At Risk":"Hibernating";
}
test("median returns middle sorted value",()=>assert.equal(median([9,1,5]),5));
test("median returns zero for empty input",()=>assert.equal(median([]),0));
test("RFM score maps to expected segment",()=>{
  assert.equal(rfmSegment(14),"Champions");
  assert.equal(rfmSegment(11),"Loyal");
  assert.equal(rfmSegment(8),"Potential");
  assert.equal(rfmSegment(5),"At Risk");
  assert.equal(rfmSegment(3),"Hibernating");
});
