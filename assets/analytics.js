(function (window) {
  'use strict';

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', 'G-100LZFZ232');

  !function(f,b,e,v,n,t,s){
    if(f.fbq)return;
    n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];
    t=b.createElement(e);t.async=!0;t.src=v;
    s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)
  }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  window.fbq('init', '1291262682907879');
  window.fbq('track', 'PageView');

  function trackQuizStep(campaign, questionId, answer) {
    if (window.gtag) {
      window.gtag('event', 'quiz_step_completed', {
        campaign: campaign,
        question_id: questionId,
        answer: answer
      });
    }
  }

  function trackWhatsAppClick(campaign) {
    if (window.gtag) {
      window.gtag('event', 'whatsapp_click', { campaign: campaign });
    }
    if (window.fbq) {
      window.fbq('track', 'Lead', { campaign: campaign });
    }
  }

  window.MatasAnalytics = {
    trackQuizStep: trackQuizStep,
    trackWhatsAppClick: trackWhatsAppClick
  };
})(window);
