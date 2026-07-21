let lamp = document.getElementById("lamp");

let btn = document.getElementById("btn");


let isRun = true;



// rê chuột vào dừng

lamp.onmouseenter=function(){

lamp.style.animationPlayState="paused";

}



// rê chuột ra chạy

lamp.onmouseleave=function(){


if(isRun){

lamp.style.animationPlayState="running";

}


}



// nút bật tắt

btn.onclick=function(){


if(isRun){


lamp.style.animationPlayState="paused";

isRun=false;


btn.innerHTML="▶ Quay lại";


}

else{


lamp.style.animationPlayState="running";


isRun=true;


btn.innerHTML="⏸ Dừng / ▶ Quay";


}


}