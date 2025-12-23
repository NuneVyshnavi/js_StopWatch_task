// let data=function(){
//     let time=document.getElementById('time');
//     let a=new Date();
//     let res=a.toLocaleTimeString();
//     time.innerHTML=res;
// }
// setInterval(data,1000);



setInterval(()=>{
    let time=document.getElementById('time');
    let a=new Date();
    let res=a.toLocaleTimeString();
    time.innerHTML=res;
},1000);