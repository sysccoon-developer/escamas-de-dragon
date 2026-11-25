document.addEventListener('DOMContentLoaded', () => {
  const phone = '524771013305';
  const defaultMessage = 'Hola, alquimistas 🧙‍♂️ quiero adquirir Escamas de Dragón 🐲';

  const isMobile =
    navigator.userAgentData?.mobile ||
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

  const buildWhatsAppUrl = (message = defaultMessage) => {
    const host = isMobile ? 'api.whatsapp' : 'web.whatsapp';
    return `https://${host}.com/send?l=es&phone=${phone}&text=${encodeURIComponent(message)}`;
  };

  // 1. Botones generales (header / flotante)
  ['whatsIconButton', 'whatsFloatingButton'].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) btn.href = buildWhatsAppUrl();
  });

  // 2. Botones de paquetes generados dinámicamente desde atributos data-*
  document.querySelectorAll('[data-wa-pack]').forEach((btn) => {
    const { waPack, waQty, waPrice } = btn.dataset;
    const message = `Buen día, alquimistas 🧙‍♂️ Quisiera adquirir *${waPack}* (${waQty} bolsas de Escamas de Dragón a precio directo $${waPrice} MXN).`;
    btn.href = buildWhatsAppUrl(message);
  });
});