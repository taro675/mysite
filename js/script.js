/*==========================
  Loading
==========================*/

window.addEventListener("load", () => {

    const loading = document.getElementById("loading");

    loading.style.opacity = "0";

    setTimeout(() => {

        loading.style.display = "none";

    }, 600);

});


/*==========================
  タイピング
==========================*/

const title = document.getElementById("typing");

const text = "私の好きな動物";

let i = 0;

title.textContent = "";

function typing() {

    if (i < text.length) {

        title.textContent += text.charAt(i);

        i++;

        setTimeout(typing, 180);

    }

}

typing();


/*==========================
  フェードイン
==========================*/

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.2
});

document.querySelectorAll("section").forEach(section=>{

    section.classList.add("fade");

    observer.observe(section);

});


/*==========================
 TOPへ戻る
==========================*/

const topButton = document.getElementById("topButton");

window.addEventListener("scroll",()=>{

    if(window.scrollY>300){

        topButton.style.display="block";

    }else{

        topButton.style.display="none";

    }

});

topButton.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});


/*==========================
 Header
==========================*/

const header = document.querySelector("header");

window.addEventListener("scroll",()=>{

    if(window.scrollY>80){

        header.style.background="rgba(255,255,255,.95)";

        header.style.boxShadow="0 8px 30px rgba(0,0,0,.15)";

    }else{

        header.style.background="rgba(255,255,255,.55)";

        header.style.boxShadow="none";

    }

});


/*==========================
 Lightbox
==========================*/

const images = document.querySelectorAll(".gallery img");

const overlay = document.createElement("div");

overlay.id = "lightbox";

overlay.style.cssText = `
position:fixed;
top:0;
left:0;
width:100%;
height:100%;
background:rgba(0,0,0,.8);
display:none;
justify-content:center;
align-items:center;
z-index:9999;
cursor:pointer;
`;

const bigImage = document.createElement("img");

bigImage.style.maxWidth="90%";
bigImage.style.maxHeight="90%";
bigImage.style.borderRadius="20px";
bigImage.style.boxShadow="0 20px 50px rgba(0,0,0,.4)";

overlay.appendChild(bigImage);

document.body.appendChild(overlay);

images.forEach(img=>{

    img.addEventListener("click",()=>{

        bigImage.src=img.src;

        overlay.style.display="flex";

    });

});

overlay.addEventListener("click",()=>{

    overlay.style.display="none";

});


/*==========================
 動画 自動再生
==========================*/

const video = document.querySelector("video");

if(video){

const videoObserver = new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

video.muted=true;

video.play();

}else{

video.pause();

}

});

},{threshold:.6});

videoObserver.observe(video);

}


/*==========================
 パララックス
==========================*/

window.addEventListener("scroll",()=>{

    const y = window.pageYOffset;

    document.body.style.backgroundPositionY = y * 0.2 + "px";

});


/*==========================
 マウス追従
==========================*/

const circle = document.createElement("div");

circle.style.cssText=`
position:fixed;
width:18px;
height:18px;
border-radius:50%;
background:#F4A259;
pointer-events:none;
z-index:99999;
opacity:.7;
transition:transform .08s linear;
`;

document.body.appendChild(circle);

document.addEventListener("mousemove",(e)=>{

    circle.style.left=e.clientX-9+"px";

    circle.style.top=e.clientY-9+"px";

});


/*==========================
 ナビ スムーズスクロール
==========================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

const target=document.querySelector(this.getAttribute("href"));

target.scrollIntoView({

behavior:"smooth"

});

});

});


/*==========================
 カードふわっと表示
==========================*/

const cards=document.querySelectorAll(".reason");

cards.forEach((card,index)=>{

card.style.opacity="0";

card.style.transform="translateY(50px)";

setTimeout(()=>{

card.style.transition=".8s";

card.style.opacity="1";

card.style.transform="translateY(0)";

},800+(index*250));

});


/*==========================
 ギャラリー ホバー回転
==========================*/

images.forEach(img=>{

img.addEventListener("mouseenter",()=>{

img.style.transform="scale(1.08) rotate("+(Math.random()*6-3)+"deg)";

});

img.addEventListener("mouseleave",()=>{

img.style.transform="scale(1) rotate(0deg)";

});

});


/*==========================
 Hero画像クリック
==========================*/

const heroImage=document.querySelector(".hero img");

if(heroImage){

heroImage.addEventListener("click",()=>{

heroImage.animate([

{transform:"scale(1)"},

{transform:"scale(1.08)"},

{transform:"scale(1)"}

],{

duration:500

});

});

}


/*==========================
 スクロール進捗バー
==========================*/

const progress=document.createElement("div");

progress.style.cssText=`
position:fixed;
top:0;
left:0;
height:5px;
background:#F4A259;
width:0%;
z-index:99999;
`;

document.body.appendChild(progress);

window.addEventListener("scroll",()=>{

const winScroll=document.documentElement.scrollTop;

const height=document.documentElement.scrollHeight-document.documentElement.clientHeight;

const scrolled=(winScroll/height)*100;

progress.style.width=scrolled+"%";

});


/*==========================
 Console
==========================*/

console.log("🐹 Capybara Site Loaded!");