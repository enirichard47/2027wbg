const PROJECT = { contract: "3fDrVcBtopBc74pEbsVV1MRKddGEWGUYqhbTkRkWpump", xUrl: "https://x.com/WILLBEGREAT2027", telegramUrl: "https://t.me/+_nEYKcPfWDQ0OThh" };
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".site-nav");
function closeMenu(){ menuButton.setAttribute("aria-expanded","false"); nav.classList.remove("open"); document.body.classList.remove("menu-open"); }
menuButton.addEventListener("click",()=>{const open=menuButton.getAttribute("aria-expanded")==="true";menuButton.setAttribute("aria-expanded",String(!open));nav.classList.toggle("open",!open);document.body.classList.toggle("menu-open",!open);});
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",closeMenu));
const scrollProgressBar=document.getElementById("scroll-progress-bar"),scrollProgressLabel=document.getElementById("scroll-progress-label");let scrollProgressFrame=0;function updateScrollProgress(){if(!scrollProgressBar)return;const scrollable=document.documentElement.scrollHeight-window.innerHeight;const percent=scrollable>0?Math.min(100,Math.max(0,window.scrollY/scrollable*100)):0;scrollProgressBar.style.transform=`scaleX(${percent/100})`;if(scrollProgressLabel)scrollProgressLabel.textContent=percent>=99.5?"BE IT.":"2027 / SIGNAL";scrollProgressFrame=0;}window.addEventListener("scroll",()=>{if(!scrollProgressFrame)scrollProgressFrame=requestAnimationFrame(updateScrollProgress);},{passive:true});window.addEventListener("resize",updateScrollProgress);updateScrollProgress();
document.querySelectorAll(".js-x-link").forEach(link=>{link.href=PROJECT.xUrl;link.target="_blank";link.rel="noopener noreferrer";});document.querySelectorAll(".js-telegram-link").forEach(link=>{link.href=PROJECT.telegramUrl;link.target="_blank";link.rel="noopener noreferrer";});
document.querySelectorAll(".js-contract-full").forEach(el=>el.textContent=PROJECT.contract||"Add address here");
const chartContainer=document.getElementById("chart-container");
const formatUsd=value=>{const amount=Number(value);if(!Number.isFinite(amount))return"TBA";return new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",notation:"compact",maximumFractionDigits:2}).format(amount);};
const formatTokenPrice=value=>{const amount=Number(value);if(!Number.isFinite(amount))return"TBA";if(amount===0)return"$0.00";if(amount<.000001)return`$${amount.toExponential(2)}`;if(amount<.01)return`$${amount.toFixed(6)}`;return`$${amount.toFixed(4)}`;};
function showChartMessage(title,message){if(!chartContainer||chartContainer.querySelector("iframe"))return;chartContainer.innerHTML=`<div class="chart-placeholder"><div class="placeholder-icon">✳</div><h3>${title}</h3><p>${message}</p><a class="chart-external-link" href="https://dexscreener.com/solana/${encodeURIComponent(PROJECT.contract)}" target="_blank" rel="noopener noreferrer">Open token on Dexscreener</a></div>`;}
async function fetchDexData(){try{const response=await fetch(`https://api.dexscreener.com/token-pairs/v1/solana/${encodeURIComponent(PROJECT.contract)}`,{headers:{accept:"application/json"}});if(!response.ok)throw new Error(`Dexscreener returned ${response.status}`);const pools=await response.json();const pair=Array.isArray(pools)?pools.filter(pool=>pool.chainId==="solana"&&pool.pairAddress).sort((a,b)=>(Number(b.liquidity?.usd)||0)-(Number(a.liquidity?.usd)||0))[0]:null;if(!pair){document.getElementById("stat-mcap").textContent="TBA";document.getElementById("stat-price").textContent="TBA";document.getElementById("stat-volume").textContent="TBA";document.getElementById("stat-change").textContent="TBA";showChartMessage("WAITING FOR A LIVE POOL","Dexscreener has not indexed a trading pair for this token yet.");return;}const marketCap=pair.marketCap??pair.fdv;document.getElementById("stat-mcap").textContent=formatUsd(marketCap);document.getElementById("stat-price").textContent=formatTokenPrice(pair.priceUsd);document.getElementById("stat-volume").textContent=formatUsd(pair.volume?.h24);const change=Number(pair.priceChange?.h24);const changeElement=document.getElementById("stat-change");changeElement.textContent=Number.isFinite(change)?`${change>0?"+":""}${change.toFixed(2)}%`:"TBA";changeElement.style.color=Number.isFinite(change)&&change>=0?"#24694a":"#a32328";if(chartContainer&&chartContainer.dataset.pairAddress!==pair.pairAddress){chartContainer.dataset.pairAddress=pair.pairAddress;const params=new URLSearchParams({embed:"1",loadChartSettings:"0",trades:"0",info:"0",chartLeftToolbar:"0",chartTheme:"dark",theme:"dark",chartStyle:"1",interval:"15",chartType:"price"});chartContainer.innerHTML=`<iframe title="Live ${pair.baseToken?.symbol||"token"} price chart on Dexscreener" src="https://dexscreener.com/solana/${encodeURIComponent(pair.pairAddress)}?${params}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="clipboard-write"></iframe>`;}}catch(error){console.error("Dexscreener data load error:",error);document.getElementById("stat-mcap").textContent="TBA";document.getElementById("stat-price").textContent="TBA";document.getElementById("stat-volume").textContent="TBA";document.getElementById("stat-change").textContent="TBA";showChartMessage("MARKET DATA UNAVAILABLE","Dexscreener could not be reached right now. Try again shortly.");}}
fetchDexData();setInterval(fetchDexData,30000);
const toast=document.querySelector(".toast");let toastTimer;
document.querySelectorAll(".js-copy").forEach(button=>button.addEventListener("click",async()=>{if(!PROJECT.contract){toast.textContent="Address will be added soon.";toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2200);return;}try{await navigator.clipboard.writeText(PROJECT.contract);}catch{const input=document.createElement("textarea");input.value=PROJECT.contract;document.body.appendChild(input);input.select();document.execCommand("copy");input.remove();}toast.textContent="Address copied!";toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2200);}));
if("IntersectionObserver" in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}}),{threshold:.12});document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));}else document.querySelectorAll(".reveal").forEach(el=>el.classList.add("visible"));
if("IntersectionObserver" in window){const sectionObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){document.querySelectorAll("main section.active-section").forEach(section=>section.classList.remove("active-section"));entry.target.classList.add("active-section");}}),{rootMargin:"-34% 0px -54% 0px",threshold:0});document.querySelectorAll("main section.section[id]").forEach(section=>sectionObserver.observe(section));}
const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
document.querySelectorAll(".faq-item").forEach(item=>item.addEventListener("click",()=>{const open=item.classList.contains("open");document.querySelectorAll(".faq-item").forEach(el=>el.classList.remove("open"));if(!open)item.classList.add("open");}));
const manifesto=document.querySelector(".manifesto");if(manifesto&&window.matchMedia("(pointer:fine)").matches){manifesto.addEventListener("pointermove",event=>{const bounds=manifesto.getBoundingClientRect();manifesto.style.setProperty("--signal-x",`${event.clientX-bounds.left}px`);manifesto.style.setProperty("--signal-y",`${event.clientY-bounds.top}px`);});manifesto.addEventListener("pointerleave",()=>{manifesto.style.removeProperty("--signal-x");manifesto.style.removeProperty("--signal-y");});}
const preloader=document.getElementById("preloader"),preloaderBar=document.getElementById("preloader-bar"),preloaderPercent=document.getElementById("preloader-percent"),preloaderTrack=document.querySelector(".preloader-track");let progress=0;function setProgress(value){progress=value;if(preloaderBar)preloaderBar.style.width=`${value}%`;if(preloaderPercent)preloaderPercent.textContent=`${String(value).padStart(2,"0")}%`;if(preloaderTrack)preloaderTrack.setAttribute("aria-valuenow",String(value));}const loaderInterval=setInterval(()=>setProgress(Math.min(88,progress+13)),100);function completeLoader(){clearInterval(loaderInterval);setProgress(100);setTimeout(()=>preloader&&preloader.classList.add("fade-out"),420);}window.addEventListener("load",completeLoader);setTimeout(completeLoader,1800);// Meme Generator Logic
// ==========================================================================
const memeState = {
  image: null,
  imageSrc: 'images/rave.jpg',
  topText: '',
  bottomText: '',
  fontSize: 40,
  fontFamily: 'Impact',
};

function initMemeGenerator() {
  const canvas = document.getElementById('meme-canvas');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  const topTextInput = document.getElementById('top-text-input');
  const bottomTextInput = document.getElementById('bottom-text-input');
  const fontSizeSlider = document.getElementById('font-size-slider');
  const fontSizeVal = document.getElementById('font-size-val');
  const fontFamilySelect = document.getElementById('font-family-select');
  const downloadBtn = document.getElementById('download-meme-btn');
  const resetBtn = document.getElementById('reset-meme-btn');
  const fileUpload = document.getElementById('custom-image-upload');
  const thumbButtons = document.querySelectorAll('.thumb-card[data-src]');
  
  function drawMeme() {
    if (!memeState.image) return;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const cw = canvas.width;
    const ch = canvas.height;
    const imgWidth = memeState.image.width;
    const imgHeight = memeState.image.height;
    
    // Cover scale drawing
    const ratio = Math.max(cw / imgWidth, ch / imgHeight);
    const x = (cw - imgWidth * ratio) / 2;
    const y = (ch - imgHeight * ratio) / 2;
    
    ctx.drawImage(memeState.image, x, y, imgWidth * ratio, imgHeight * ratio);
    
    // Setup stroke and fill for classic impact meme styling
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = Math.max(4, memeState.fontSize / 6);
    ctx.textAlign = 'center';
    ctx.lineJoin = 'round';
    
    ctx.font = `900 ${memeState.fontSize}px ${memeState.fontFamily}`;
    
    // Draw top text (wrapped to fit)
    if (memeState.topText) {
      ctx.textBaseline = 'top';
      const lines = wrapText(ctx, memeState.topText.toUpperCase(), cw - 40);
      let yOffset = 25;
      lines.forEach(line => {
        ctx.strokeText(line, cw / 2, yOffset);
        ctx.fillText(line, cw / 2, yOffset);
        yOffset += memeState.fontSize * 1.15;
      });
    }
    
    // Draw bottom text (wrapped to fit)
    if (memeState.bottomText) {
      ctx.textBaseline = 'bottom';
      const lines = wrapText(ctx, memeState.bottomText.toUpperCase(), cw - 40);
      let yOffset = ch - 25;
      for (let i = lines.length - 1; i >= 0; i--) {
        ctx.strokeText(lines[i], cw / 2, yOffset);
        ctx.fillText(lines[i], cw / 2, yOffset);
        yOffset -= memeState.fontSize * 1.15;
      }
    }
  }

  function wrapText(context, text, maxWidth) {
    const words = text.split(' ');
    const lines = [];
    let currentLine = '';
    
    for (let n = 0; n < words.length; n++) {
      const testLine = currentLine + words[n] + ' ';
      const metrics = context.measureText(testLine);
      const testWidth = metrics.width;
      if (testWidth > maxWidth && n > 0) {
        lines.push(currentLine.trim());
        currentLine = words[n] + ' ';
      } else {
        currentLine = testLine;
      }
    }
    lines.push(currentLine.trim());
    return lines;
  }

  function loadMemeTemplate(src) {
    const img = new Image();
    img.onload = function() {
      memeState.image = img;
      drawMeme();
    };
    img.src = src;
  }
  
  // Event listeners
  topTextInput.addEventListener('input', (e) => {
    memeState.topText = e.target.value;
    drawMeme();
  });
  
  bottomTextInput.addEventListener('input', (e) => {
    memeState.bottomText = e.target.value;
    drawMeme();
  });
  
  fontSizeSlider.addEventListener('input', (e) => {
    memeState.fontSize = parseInt(e.target.value, 10);
    fontSizeVal.textContent = `${memeState.fontSize}px`;
    drawMeme();
  });
  
  fontFamilySelect.addEventListener('change', (e) => {
    memeState.fontFamily = e.target.value;
    drawMeme();
  });
  
  thumbButtons.forEach(button => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.template-thumbnails .thumb-card').forEach(el => el.classList.remove('active'));
      button.classList.add('active');
      const src = button.getAttribute('data-src');
      loadMemeTemplate(src);
    });
  });
  
  fileUpload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function(event) {
        document.querySelectorAll('.template-thumbnails .thumb-card').forEach(el => el.classList.remove('active'));
        document.querySelector('.upload-thumb').classList.add('active');
        loadMemeTemplate(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  });
  
  resetBtn.addEventListener('click', () => {
    topTextInput.value = '';
    bottomTextInput.value = '';
    fontSizeSlider.value = 40;
    fontSizeVal.textContent = '40px';
    fontFamilySelect.value = 'Impact';
    
    memeState.topText = '';
    memeState.bottomText = '';
    memeState.fontSize = 40;
    memeState.fontFamily = 'Impact';
    
    document.querySelectorAll('.template-thumbnails .thumb-card').forEach(el => el.classList.remove('active'));
    const defaultCard = document.querySelector('.thumb-card[data-src="images/rave.jpg"]');
    if (defaultCard) {
      defaultCard.classList.add('active');
    }
    loadMemeTemplate('images/rave.jpg');
  });
  
  downloadBtn.addEventListener('click', () => {
    try {
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = '2027-will-be-great.png';
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error('Error downloading meme:', err);
      alert('Could not download image directly. Try right-clicking the canvas to save it.');
    }
  });
  
  // Initial load
  loadMemeTemplate(memeState.imageSrc);
}

// Wire up on load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMemeGenerator);
} else {
  initMemeGenerator();
}





