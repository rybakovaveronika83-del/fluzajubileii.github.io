// Плавное появление элементов при прокрутке
const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });
},{
    threshold:0.25
});

document.querySelectorAll(".page").forEach(section=>{
    observer.observe(section);
});

// Небольшой параллакс для цветов
window.addEventListener("scroll",()=>{
    const y = window.pageYOffset;
    const left = document.querySelector(".flower-left");
    const right = document.querySelector(".flower-right");
    
    if(left) left.style.transform = `translateY(${y*0.12}px)`;
    if(right) right.style.transform = `translateY(-${y*0.12}px)`;
});

// Золотые частицы (исправлено!)
const body = document.body;
for(let i=0;i<30;i++){
    let star=document.createElement("span");
    star.className="sparkle";
    star.style.left=Math.random()*100+"vw";
    star.style.top=Math.random()*100+"vh";
    star.style.animationDelay=Math.random()*6+"s";
    star.style.animationDuration=(4+Math.random()*5)+"s";
    star.style.pointerEvents = "none"; // ← ВОТ ЭТО ФИКС!
    body.appendChild(star);
}
