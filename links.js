// EDITE SOMENTE OS ENDEREÇOS ABAIXO.
// Use links completos com https://. Para WhatsApp, use https://wa.me/55DDDNUMERO
// Enquanto estiverem vazios, os botões avisarão que o link ainda não foi cadastrado.
const LINKS = {
  whatsapp: "https://wa.me/5532984597009",
  linkedin: "https://www.linkedin.com/in/inova-blocos-juiz-de-fora-9216a1444?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  tiktok: "https://www.tiktok.com/@inovablocos.juizdefora?_r=1&_t=ZS-9CKh2GKB2TV",
  facebook: "https://www.facebook.com/share/1ET46GQBvw/"
};

for (const button of document.querySelectorAll('[data-social]')) {
  const destination = (LINKS[button.dataset.social] || '').trim();
  if (/^https:\/\//i.test(destination)) {
    button.href = destination;
    button.target = '_blank';
    button.rel = 'noopener noreferrer';
  } else {
    button.addEventListener('click', event => {
      event.preventDefault();
      window.alert('Este canal ainda está sendo configurado. Em breve, o link estará disponível.');
    });
  }
}
