import { site } from "@/lib/site";

// Google Map of the office. Size it with the className you pass in.
export default function OfficeMap({ className = "" }: { className?: string }) {
  return (
    <iframe
      title="Map showing the Kidron Security Investigation Agency office"
      src={site.map.embedUrl}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
      className={`border-0 ${className}`}
    />
  );
}