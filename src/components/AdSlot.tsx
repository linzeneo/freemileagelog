export default function AdSlot() {
  return process.env.NEXT_PUBLIC_ADSENSE_CLIENT ? (
    <aside style={{ minHeight: 100 }}>
      <ins
        className="adsbygoogle"
        data-ad-client={process.env.NEXT_PUBLIC_ADSENSE_CLIENT}
      />
    </aside>
  ) : null;
}
