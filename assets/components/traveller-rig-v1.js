function traveller(parent){
 let root=group(parent),hip=group(root),body=group(hip),k=mat('#ac6245',.69,0),hair=mat('#211726',.49,.01),jacket=mat('#037e80',.62,.02),scarf=mat('#ff9160',.7,.03)
 let head=group(body,0,.548,.026)
 ball(head,0,0,0,.102,.141,.114,k)
 ball(head,0,.037,-.041,.12,.148,.124,hair)
 ball(head,-.052,.101,.058,.069,.043,.074,hair).rotation.z=.37
 ball(head,.046,.107,.055,.073,.04,.077,hair).rotation.z=-.3
 ball(head,0,.086,-.148,.092,.092,.081,hair)
 for(let d of [-1,1]){
  ball(head,.099*d,-.029,0,.019,.031,.018,k);ring(head,.105*d,-.07,.01,.021,.005,brass)
  ball(head,.044*d,.004,.103,.021,.011,.009,white);ball(head,.043*d,.003,.111,.008,.009,.006,hair)
  ball(head,.043*d,.028,.103,.024,.004,.006,hair).rotation.z=-d*.13
 }
 ball(head,0,-.022,.114,.013,.018,.014,k);ball(head,0,.042,.11,.005,.005,.005,red)
 tube(head,[[-.024,-.059,.097],[0,-.066,.101],[.024,-.059,.097]],.004,'#692e36')
 cyl(body,0,.412,0,.068,.143,k);ball(body,0,.223,0,.184,.249,.118,jacket)
 ball(body,0,.026,0,.202,.113,.148,jacket)
 for(let i=0;i<5;i++)cyl(body,0,.331-.041*i,.117,.009,.01,brass,'z')
 for(let x of [-1,1]){let r=ball(body,.126*x,.253,.066,.044,.209,.059,scarf);r.rotation.z=x*.196}
 ball(body,0,.379,.056,.137,.042,.117,scarf)
 const joints=[-1,1].map(d=>{
 let arm=group(body,d*.18,.319,0)
 ball(arm,0,-.102,0,.055,.155,.064,jacket)
 let fore=group(arm,0,-.229,0)
 ball(fore,0,-.11,0,.038,.136,.042,k);cyl(fore,0,-.187,0,.037,.014,brass)
 ball(fore,0,-.261,.009,.038,.067,.034,k)
 let leg=group(hip,.098*d,.005,.005)
 ball(leg,0,0,.166,.089,.082,.225,jacket)
 let shin=group(leg,0,0,.357)
 ball(shin,0,-.257,0,.065,.288,.059,ivory)
 ball(shin,0,-.532,.046,.065,.055,.124,mat('#643c38'))
 return {arm,fore,leg,shin}
 })
 let bag=group(root)
 box(bag,0,0,0,.553,.269,.356,mat('#d65c28',.33,.22),.059)
 for(let d of [-1,1]){
 box(bag,.201*d,0,0,.022,.278,.356,brass,.005)
 for(let z of [-1,1])cyl(bag,.214*d,-.144,.136*z,.029,.047,rubber,'z')
 }
 for(let i=-3;i<=3;i++)box(bag,i*.053,0,.178,.019,.186,.011,mat('#af4722'),.005)
 balustrade(bag,0,.042,.203,.123,.053,.45)
 shade(bag,0,-.158,0,.968,.69)
 return {root,seek(p){
 let slide=sm(p,.04,.47),rise=sm(p,.47,.44)
 bag.position.set(.196-.11*slide,.179,.695-.611*slide)
 hip.position.set(-.16,.599+.008*(1-rise),.319+.105*(1-rise))
 body.rotation.x=1.344*(1-rise)+.028;body.rotation.y=.338*(1-rise)
 head.rotation.x=-.289+.243*rise;head.rotation.y=-.343+.628*rise
 for(let [i,{arm,fore,leg,shin}] of joints.entries()){
 arm.rotation.x=-.354+rise*.417;fore.rotation.x=-.279-rise*1.217;arm.rotation.z=(i?1:-1)*(.17-.35*rise)
 leg.rotation.y=(i?1:-1)*.081;shin.rotation.x=-.157-.097*i
 }
 }}
}
