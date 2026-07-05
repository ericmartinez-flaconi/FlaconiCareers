import { getDictionary } from '@/lib/dictionary';

export default async function Footer({ lang }) {
  const dict = await getDictionary(lang);

  return (
    <footer>
      {/* Link columns */}
      <div style={{ borderTop: '1px solid #e0e0e0', padding: '32px 16px', background: 'rgb(250, 248, 244)' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
              <svg width="16" height="16" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill="#151319" d="M35.084 19.605c-.066-.535-.344-.953-.807-1.24-.52-.323-1.121-.43-1.74-.487a8.155 8.155 0 0 0-2.066.105 73.52 73.52 0 0 0-2.47.456c-.448.09-.892.21-1.336.324-.075.02-.156.043-.23.02-.14-.042-.11-.214.04-.32.134-.093.192-.113.462-.224a8.67 8.67 0 0 1 .476-.18l1.273-.425c.477-.157.969-.275 1.435-.46.675-.27 1.313-.61 1.858-1.113.367-.34.642-.725.754-1.189.094-.39.149-.5.194-.895a18 18 0 0 0 .119-1.442c.013-.397-.032-.79-.034-1.186a3.437 3.437 0 0 0-.22-1.154 2.49 2.49 0 0 0-1.36-1.447c-.696-.296-1.448-.369-2.205-.388 0 0-1.522-.187-5.573.444-1.767.275-3.202.518-4.206.754-.75.176-1.232.363-1.55.388-.19.014-.25-.04-.269-.115 0-.07.05-.148.246-.277.85-.564 3.208-1.617 4.51-2.154.477-.198.963-.38 1.418-.628.187-.102.223-.232.18-.422-.044-.185-.022-.354.146-.51a6.39 6.39 0 0 0 .52-.567c.086-.102.126-.226.06-.35-.093-.175-.186-.35-.276-.525-.17-.33-.188-.502.093-.833.135-.16.274-.316.398-.482.22-.292.23-.59.045-.868a2.952 2.952 0 0 0-.43-.527c-.3-.28-.54-.585-.688-.974-.186-.488-.665-.753-1.222-.71-1.858.146-3.685.766-5.403 1.447-.9.356-1.793.738-2.674 1.146-.917.424-1.83.86-2.717 1.347a51.922 51.922 0 0 0-2.873 1.713c-1.128.717-2.164 1.563-3.186 2.42a35.156 35.156 0 0 0-2.45 2.28c-.962.998-1.723 2.13-2.48 3.28-1.322 2.011-1.047 4.858.5 6.68.288.341.615.648 1.06.79.252.08.532.11.804.123.45.025.903-.026 1.338-.197.292-.115.58-.24.865-.368l.042-.022c.062-.028.127-.056.19-.086 1.09-.514 2.175-1.119 3.25-1.66.108-.055.224-.114.347-.119a.2.2 0 0 1 .107.025.14.14 0 0 1 .064.114c0 .087-.075.12-.137.164-.08.057-.16.111-.243.166-.163.108-.328.214-.49.324-.215.145-.428.29-.64.44-.46.326-.92.657-1.374.994a51.19 51.19 0 0 0-2.146 1.68 45.756 45.756 0 0 0-2.24 2.02c-.856.81-1.646 1.683-1.903 2.847-.148.67-.172 1.33-.03 1.98.123.568.241 1.138.4 1.697.173.611.35 1.224.594 1.807.36.867.912 1.6 1.757 2.08.448.255.96.283 1.484.168.333-.074.65-.21.94-.386a24.54 24.54 0 0 0 2.773-1.916c.953-.77 1.884-1.534 2.951-2.154.035-.02.07-.04.11-.046a.17.17 0 0 1 .184.11c.053.174-.276.39-.38.486-.5.457-.964.935-1.322 1.508-.358.572-.66 1.16-.833 1.8-.246.91-.285 1.89-.02 2.8l.01.026a4.963 4.963 0 0 0 1.821 2.615c.87.65 1.995.492 2.92-.102.355-.228.682-.5 1.033-.734 1.11-.743 2.045-1.4 3.174-2.115.545-.345 1.1-.674 1.66-.998.44-.254.878-.552 1.34-.762.09-.042.393-.15.417.023a.231.231 0 0 1-.064.174 8.58 8.58 0 0 1-.192.183c-.18.163-.458.444-.62.623-.3.327-.588.665-.859 1.016a12.659 12.659 0 0 0-1.404 2.236 3.39 3.39 0 0 0-.369 1.576c0 .203.09.4.25.528.184.148.366.236.603.225.43-.02.85-.145 1.237-.328a3.67 3.67 0 0 0 .445-.25c.148-.098.285-.232.466-.27.092-.02.198-.007.266.06.133.127.15.31.358.362.267.07.517-.193.7-.348.23-.198.44-.416.663-.622a23.81 23.81 0 0 0 1.058-1.05c.755-.787 1.59-1.5 2.44-2.188a49.26 49.26 0 0 1 2.605-1.942c.904-.637 1.882-1.22 2.674-1.992a3.1 3.1 0 0 0 .757-1.117 3.994 3.994 0 0 0 .202-2.26c-.22-1.07-.879-1.764-1.942-2.092a5.14 5.14 0 0 0-1.129-.215 7.918 7.918 0 0 0-1.158-.097 13.967 13.967 0 0 0-2.046.107 29.82 29.82 0 0 0-2.193.353c-.21.043-.42.087-.628.14a7.123 7.123 0 0 0-.409.123c-.09.03-.257.077-.326-.013-.03-.039-.024-.099 0-.143.046-.082.138-.128.214-.178.084-.057.171-.11.26-.162.17-.097.345-.186.514-.285.338-.2.682-.392 1.03-.576.655-.345 1.333-.643 2.004-.952.466-.214.931-.43 1.408-.613.864-.33 1.74-.634 2.607-.956a61.884 61.884 0 0 0 1.634-.633c.467-.188.935-.38 1.393-.592a2.12 2.12 0 0 0 1-.92c.192-.364.277-.75.334-1.144.03-.207.045-.414.051-.623.01-.323.067-.658.028-.973"/></svg>
              <strong style={{ fontSize: 'var(--text-nav)' }}>Über flaconi</strong>
            </div>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <li><a href="https://www.flaconi.de/newsletter/anmeldung/" target="_blank" rel="noopener noreferrer" style={{ fontSize: 'var(--text-nav)', color: '#444', textDecoration: 'none' }}>Newsletter</a></li>
              <li><a href={`/${lang}`} style={{ fontSize: 'var(--text-nav)', color: '#444', textDecoration: 'none' }}>Career</a></li>
            </ul>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
              <span style={{ fontSize: '1rem' }}>🎧</span>
              <strong style={{ fontSize: 'var(--text-nav)' }}>Kundenservice</strong>
            </div>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <li><a href="https://www.flaconi.de/ruecksendung/" target="_blank" rel="noopener noreferrer" style={{ fontSize: 'var(--text-nav)', color: '#444', textDecoration: 'none' }}>Return shipment</a></li>
              <li><a href="https://www.flaconi.de/partnerprogramm/" target="_blank" rel="noopener noreferrer" style={{ fontSize: 'var(--text-nav)', color: '#444', textDecoration: 'none' }}>Partner program</a></li>
            </ul>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
              <span style={{ fontSize: '1rem' }}>✦</span>
              <strong style={{ fontSize: 'var(--text-nav)' }}>Now on trend</strong>
            </div>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <li><a href="https://www.flaconi.de/discover/magazin/rizinusoel/" target="_blank" rel="noopener noreferrer" style={{ fontSize: 'var(--text-nav)', color: '#444', textDecoration: 'none' }}>Rizinusöl</a></li>
            </ul>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
              <span style={{ fontSize: '1rem' }}>🌸</span>
              <strong style={{ fontSize: 'var(--text-nav)' }}>Inspiration</strong>
            </div>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <li><a href="https://www.flaconi.de/unsere-filialen/" target="_blank" rel="noopener noreferrer" style={{ fontSize: 'var(--text-nav)', color: '#444', textDecoration: 'none' }}>Unsere Filialen</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Dark bottom bar */}
      <div style={{ background: '#1a1a1a', padding: '20px 16px' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ fontSize: 'var(--text-caption)', color: '#aaa', marginRight: 4 }}>Download the app now secure offers!</div>
            <a href="#"><img src="/assets/images/store_ios.png" alt="Download on the App Store" style={{ height: 32, display: 'block' }} /></a>
            <a href="#"><img src="/assets/images/store_android.webp" alt="Get it on Google Play" style={{ height: 32, display: 'block' }} /></a>
          </div>
          <div style={{ display: 'flex', gap: 8, fontSize: 'var(--text-small)', color: '#aaa' }}>
            <a href="https://www.flaconi.de/agb/" target="_blank" rel="noopener noreferrer" style={{ color: '#aaa', textDecoration: 'underline' }}>AGB</a>
            <span>|</span>
            <a href="https://www.flaconi.de/impressum/" target="_blank" rel="noopener noreferrer" style={{ color: '#aaa', textDecoration: 'underline' }}>Impressum</a>
            <span>|</span>
            <a href="https://www.flaconi.de/datenschutz/" target="_blank" rel="noopener noreferrer" style={{ color: '#aaa', textDecoration: 'underline' }}>Datenschutz</a>
            <span>|</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
