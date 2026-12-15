import Script from "next/script";

/** GA4 loads only when NEXT_PUBLIC_GA_ID is set (Max creates the property; see the handover doc).
 *  Lead forms call window.gtag('event','generate_lead') and links marked data-track fire click events. */
export default function Analytics() {
  const id = process.env.NEXT_PUBLIC_GA_ID;
  if (!id) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">{`
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
gtag('js',new Date());gtag('config','${id}');
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(!a)return;var h=a.getAttribute('href')||'';
var ev=a.dataset.track||(h.indexOf('wa.me')>-1?'whatsapp_click':h.indexOf('tel:')===0?'phone_click':h.indexOf('/widget/bookings')>-1?'book_call_click':'');
if(ev)gtag('event',ev,{link_url:h,page_path:location.pathname});},true);`}</Script>
    </>
  );
}
