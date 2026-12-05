import { weddingInfo } from "@/data/wedding";
import { useLanguage } from "@/contexts/LanguageContext";
import { formatCopy } from "@/data/i18n";

const venue = weddingInfo.venue;

export default function LocationSection() {
  const { locale, dictionary: { location } } = useLanguage();
  const banquetLocation = formatCopy(location.room, { floor: venue.floor, hall: venue.banquetHall });
  const address = locale === "en" ? (
    <>
      {venue.englishAddress}
      <span lang="zh-TW" className="block">{venue.address}</span>
    </>
  ) : <span lang="zh-TW">{venue.address}</span>;
  return (
    <section id="location" data-localized className="px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-14 text-center">
            <p className="mb-3 text-xs tracking-[0.4em] text-rose-300">
              {location.eyebrow}
            </p>

            <h2 className="font-serif text-4xl text-stone-800 md:text-5xl">
              {location.title}
            </h2>

            <div className="mx-auto mt-5 h-px w-20 bg-gradient-to-r from-transparent via-rose-200 to-transparent" />
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <p className="mb-2 font-semibold text-stone-700">
                {formatCopy(location.hotel, venue)}
                {locale === "th" && <span lang="en" className="block">{venue.englishName}</span>}
              </p>
              <p className="mb-4 text-sm text-stone-500">
                <a href={weddingInfo.venue.googleMapsUrl} target="_blank" rel="noopener noreferrer">
                  {address}
                </a>
                <span className="mt-1 block">{banquetLocation}</span>
              </p>
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <iframe
                  title={formatCopy(location.mapTitle, venue)}
                  src={weddingInfo.venue.embedUrl}
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full"
                />
              </div>
            </div>
            <div className="flex flex-col justify-center">
              <div className="space-y-4 rounded-2xl border border-white/70 bg-white/75 p-6 backdrop-blur">
                <div>
                  <p className="mb-1 text-sm font-medium text-stone-600">{location.addressLabel}</p>
                  <p className="text-stone-700">
                    <a href={weddingInfo.venue.googleMapsUrl} target="_blank" rel="noopener noreferrer">
                      {address}
                    </a>
                    <span className="mt-1 block">{banquetLocation}</span>
                  </p>
                </div>
                <div className="h-px bg-stone-200" />
                <div>
                  <p className="mb-1 text-sm font-medium text-stone-600">{location.transport}</p>
                  <ul className="space-y-2 text-sm text-stone-600">
                    <li>{location.metro}</li>
                    <li>{location.parking}</li>
                  </ul>
                </div>
                <div className="h-px bg-stone-200" />
                <a
                  href={weddingInfo.venue.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-lg bg-rose-200 px-4 py-2 text-sm font-medium text-rose-800 transition hover:bg-rose-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700"
                >
                  {location.maps}
                </a>
              </div>
            </div>
          </div>
        </div>
    </section>
  );
}
