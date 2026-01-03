let grow =0
let btn =document.querySelector('button')
let h1 =document.querySelector('h1')
 let inner= document.querySelector('.inner')
 

btn.addEventListener('click',()=>{
    btn.style.pointerEvents='none'
   let time= 50+ Math.floor(Math.random()*50)
   let num = setInterval(()=>{
    grow++
    h1.innerHTML = grow +'%'
        inner.style.width =grow +'%'
        
    },time)
     setTimeout(()=>{
        clearInterval(num);
        btn.innerHTML='Downloaded'
        btn.style.opacity=0.5
        console.log('Downloding tine',time/10,'seconds');
        
    },time*100);
   
})