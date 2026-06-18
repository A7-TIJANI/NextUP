import { useEffect } from "react";
import { useLocation } from "react-router";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    fbq?: (...args: unknown[]) => void;
  }
}

export function trackEvent(eventName: string, params?: Record<string, unknown>) {
  if (window.gtag) window.gtag("event", eventName, params);
  if (window.fbq) window.fbq("track", eventName, params);
}

export function Analytics() {
  const location = useLocation();

  useEffect(() => {
    try {
      const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID as string || "";
      const GTM_ID = import.meta.env.VITE_GTM_ID as string || "";
      const PIXEL_ID = import.meta.env.VITE_META_PIXEL_ID as string || "";

      // Google Analytics 4
      if (GA_ID && !document.getElementById("ga-script")) {
        const gaScript = document.createElement("script");
        gaScript.id = "ga-script";
        gaScript.async = true;
        gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
        document.head.appendChild(gaScript);

        window.dataLayer = window.dataLayer || [];
        function gtag(...args: unknown[]) {
          window.dataLayer?.push(args);
        }
        window.gtag = gtag;
        window.gtag("js", new Date());
        window.gtag("config", GA_ID);
      }

      // Google Tag Manager
      if (GTM_ID && !document.getElementById("gtm-script")) {
        const gtmScript = document.createElement("script");
        gtmScript.id = "gtm-script";
        gtmScript.textContent = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`;
        document.head.appendChild(gtmScript);
      }

      // Meta Pixel — only init if a real Pixel ID is configured
      if (PIXEL_ID && !document.getElementById("fb-script")) {
        const fbScript = document.createElement("script");
        fbScript.id = "fb-script";
        fbScript.textContent = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL_ID}');fbq('track','PageView');`;
        document.head.appendChild(fbScript);
      }
    } catch (err) {
      // Analytics failure must never crash the app
      console.warn("Analytics init error:", err);
    }
  }, []);

  useEffect(() => {
    try {
      if (window.gtag) {
        window.gtag("event", "page_view", {
          page_path: location.pathname + location.search,
        });
      }
      if (window.fbq) {
        window.fbq("track", "PageView");
      }
      if (window.dataLayer) {
        window.dataLayer.push({
          event: "pageview",
          page: location.pathname + location.search,
        });
      }
    } catch (err) {
      console.warn("Analytics page_view error:", err);
    }
  }, [location]);

  return null;
}
