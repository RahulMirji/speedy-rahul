// Weighted retractable-belt posts. One unit per metre. Local base plane y=0.
function queueBarrier(parent,spaceBetween=1.8,count=3,color='#ed3959'){
 const body=group(parent),posts=group(body),web=mat(color,.69,.01)
 for(let i=0;i<count;i++){
  let x=(i-(count-1)*.5)*spaceBetween
  cyl(posts,x,.021,0,.181,.04,onyx)
  cyl(posts,x,.043,0,.18,.041,nickel,'y',.115)
  cyl(posts,x,.47,0,.037,.846,steel2)
  cyl(posts,x,.85,0,.046,.153,onyx)
  cyl(posts,x,.934,0,.047,.018,nickel)
  for(let h of [-1,1])box(posts,x+h*.047,.85,0,.024,.122,.037,coal,.007)
  if(i)box(posts,x-spaceBetween*.5,.85,0,spaceBetween-.116,.079,.011,web)
 }
 batch(posts)
 return body
}
