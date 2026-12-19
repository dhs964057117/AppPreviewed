
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import EditorCanvas from './components/EditorCanvas';
import { EditorProvider } from './store/EditorContext';

function App() {
  return (
    <EditorProvider>
      <div className="app-container">
        <Header />
        <div className="app-main">
          <Sidebar />
          <div className="app-workspace dot-pattern">
            <EditorCanvas />
          </div>
        </div>
      </div>
      <section className="studio-docs" aria-label="AppPreviewed Guide and Specifications">
        <h2>AppPreviewed — App Store &amp; Google Play Screenshot Mockup Generator</h2>
        <p>
          Design store-ready iOS and Android screenshots directly inside your browser. All uploads, device bezels, gradient backdrops, captions, and JPEG/PNG canvas exports stay 100% local on your machine.
        </p>
        <div className="studio-docs-grid">
          <div className="studio-doc-card">
            <h3>iPhone 6.9&quot; &amp; 6.5&quot; Store Sizes</h3>
            <p>Generate compliant portrait (1320×2868 / 1290×2796 / 1284×2778) and landscape App Store Connect assets without manual resizing.</p>
          </div>
          <div className="studio-doc-card">
            <h3>Google Play Store Showcases</h3>
            <p>Compose 1080×1920 phone mockups and 16:9 banners with angled device frames, bold typography, and instant PNG/JPEG export.</p>
          </div>
          <div className="studio-doc-card">
            <h3>Companion Publishing Suite</h3>
            <p>
              Pair your release workflow with{' '}
              <a href="https://suanss.com/">SuanSuan Tools</a>,{' '}
              <a href="https://imagetools.suanss.com/">CutImage compressor</a>,{' '}
              <a href="https://testflight.suanss.com/">TestFlight closed testing</a>, and{' '}
              <a href="https://tidyflip.suanss.com/">TidyFlip for Android</a>.
            </p>
          </div>
        </div>
      </section>
    </EditorProvider>
  );
}

export default App;
