//MobileNavigation
 const menuToggle=document.getElementById("menuToggle");
 const navLinks=document.getElementById("navLinks");
 menuToggle.addEventListener("click",()=>{
 const isOpen=navLinks.classList.toggle("active");
 menuToggle.setAttribute("aria-expanded",isOpen);
 menuToggle.textContent=isOpen ? "✕":"☰";
 });
 //Closemobilemenuafterclickingalink
 document.querySelectorAll(".nav-linksa").forEach(link=>{
 link.addEventListener("click",()=>{
 navLinks.classList.remove("active");
 menuToggle.setAttribute("aria-expanded","false");
 menuToggle.textContent="☰";
 });
 });
 //Automaticallyupdatefooteryear
 document.getElementById("year").textContent=
 newDate().getFullYear();
 //Highlightnavigationlinkswhilescrolling
 constsections=document.querySelectorAll("mainsection[id]");
 constnavigationLinks=document.querySelectorAll(".nav-linksa");
 window.addEventListener("scroll",()=>{
 letcurrentSection="home";
 sections.forEach(section=>{
 constsectionTop=section.offsetTop-120;
 if (window.scrollY>=sectionTop){
 currentSection=section.id;
 }
 });
 navigationLinks.forEach(link=>{
 link.classList.toggle(
 "active-link",
 link.getAttribute("href")===`#${currentSection}`
 );
});
 });