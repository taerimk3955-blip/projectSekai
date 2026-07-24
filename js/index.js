

Index
코드 · HTML 

Style
코드 · CSS 

Script
JS 

세션 한도의 90%을(를) 사용했습니다





Claude는 AI이며 실수할 수 있습니다. 응답을 다시 한번 확인해 주세요.
Script · JS
// 이 파일이 정상적으로 로드되었을 때만 body에 'js-ready' 클래스를 붙입니다.
// style.css는 기본적으로 .reveal 요소를 "보임" 상태로 두고,
// js-ready가 붙었을 때만 숨김→등장 애니메이션을 적용하므로
// 스크립트가 어떤 이유로든 로드되지 않아도 콘텐츠는 항상 보입니다.
document.body.classList.add('js-ready');
 
// 헤더 스크롤 그림자
const header = document.getElementById('siteHeader');
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 10);
  });
}
 
// TOP 버튼
const topBtn = document.getElementById('topBtn');
if (topBtn) {
  topBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
 
// 스크롤 reveal (IntersectionObserver)
if ('IntersectionObserver' in window) {
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(el => io.observe(el));
} else {
  // IntersectionObserver 미지원 브라우저: 그냥 다 보이게 처리
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
}
 
// EVENT 배너 dots 데모 인터랙션
const dots = document.querySelectorAll('.dots span');
let dotIndex = 0;
if (dots.length) {
  setInterval(() => {
    dots[dotIndex].classList.remove('on');
    dotIndex = (dotIndex + 1) % dots.length;
    dots[dotIndex].classList.add('on');
  }, 3000);
}