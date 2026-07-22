let img=["1.png","2.png","3.png"];
let a=document.querySelector(".container");
let dom=" ";
for(let i=0;i<img.length;i++)
{
    dom+=`<img src="${img[i]}">`;
}
a.innerHTML=dom;