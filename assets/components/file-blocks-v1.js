// Logical file-segment teaching model. Parent at the world centre of one block.
function fileBlock(p,number=null,col='#ffb632'){
 let a=group(p)
 box(a,0,0,0,.968,.854,.72,metal,.091)
 box(a,0,0,.04,.966,.836,.612,mat(col,.42,.16),.074)
 box(a,0,0,.356,.864,.743,.035,mat('#281f1a',.42,.21),.026)
 box(a,0,-.268,.379,.623,.038,.016,led(col),.008)
 for(let j=-2;j<=2;j++)box(a,j*.109,.427,.011,.058,.018,.29,brass,.007)
 if(number!==null)caption3(a,String(number),0,.039,.378,.775,.594,white)
 else for(let i=-1;i<=1;i++)box(a,i*.14,.035,.38,.089,.356,.019,led(col))
 batch(a)
 return a
}
