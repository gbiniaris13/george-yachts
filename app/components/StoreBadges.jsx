// 2027-01-02, George: the client app is on Google Play and the site says so.
// The file is Google's own badge, byte for byte
// (play.google.com/intl/en_us/badges). Its transparent edge IS the clear space
// Google asks for, so the picture is never cropped: of the 646 x 250 file the
// badge itself is 564 x 168, which draws 33.6px tall at 50 and 40px at 60
// (Google's floor is 28). width/height are fixed so nothing moves on load.
//
// Desktop: in the masthead. Phone: the bar stays clean, and the badge sits on
// the home hero, first in the open menu and in the footer of every page.
export default function StoreBadges({ className, height }) {
  return (
    <div className={`gy-store-badges ${className}`}>
      <a
        href="https://play.google.com/store/apps/details?id=com.georgeyachts.app"
        target="_blank"
        rel="noopener"
        className="gy-play-badge"
      >
        <img
          src="/images/badges/get-it-on-google-play.png"
          alt="Get it on Google Play"
          width={Math.round((height * 646) / 250)}
          height={height}
          decoding="async"
        />
      </a>
    </div>
  );
}
