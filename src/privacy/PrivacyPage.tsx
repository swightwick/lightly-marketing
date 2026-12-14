import { LegalLayout, LegalSection } from "../components/LegalLayout";

function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy" lastUpdated="December 7, 2026">
      <p className="text-sm leading-relaxed text-neutral-600">
        Lightly is a Mac app for controlling Philips Hue lights. This policy
        covers both the Lightly app and this website (lightlyapp.dev). The
        short version: the app itself doesn't have an account system, doesn't
        collect analytics, and doesn't send your data anywhere except
        directly to your own Hue Bridge, on your own network. This website
        uses standard, aggregated visitor analytics, described below.
      </p>

      <LegalSection heading="The Lightly app">
        <p>
          The Mac app has no sign-up, no user accounts, and no analytics or
          crash-reporting SDKs. It doesn't collect your name, email address,
          location, usage statistics, or any other personal information, and
          it has no server that your data could be sent to even if it wanted
          to.
        </p>
      </LegalSection>

      <LegalSection heading="What's stored, and where">
        <p>
          Lightly stores a small amount of configuration locally on your Mac
          so the app works the way you've set it up — your bridge's local IP
          address, your room order and custom icons, your chosen accent
          colors, your default room, and your favorited presets. This lives
          in a local settings file inside the app's own sandboxed container
          and never leaves your Mac.
        </p>
        <p>
          Your bridge's access key — the credential that lets Lightly control
          your lights — is stored separately in the macOS Keychain, which
          Apple encrypts and ties to your Mac and user account. It is never
          written to a plaintext file.
        </p>
      </LegalSection>

      <LegalSection heading="Network communication">
        <p>
          Lightly talks directly to your Hue Bridge over your home network to
          read and control your rooms, lights, and scenes. This traffic stays
          on your local network and goes straight to the bridge — it is never
          routed through a server we operate.
        </p>
        <p>
          The one exception is during initial setup: if you use automatic
          bridge discovery, Lightly makes a single request to Philips'
          discovery service to look up your bridge's address on your
          network. That request doesn't include anything about your lights
          or your identity, and you can skip it entirely by entering your
          bridge's IP address manually instead.
        </p>
      </LegalSection>

      <LegalSection heading="Desktop widgets">
        <p>
          If you add one of Lightly's desktop widgets, the app duplicates
          your bridge's address and access key, along with your rooms and
          favorited presets, into a second Keychain item shared with the
          widget via a private access group, so the widget can display your
          lights and control them directly without reopening the app. This
          stays in the macOS Keychain on your Mac and never leaves it.
        </p>
      </LegalSection>

      <LegalSection heading="This website">
        <p>
          lightlyapp.dev uses Google Tag Manager and Google Analytics to
          understand aggregate traffic to this website — things like which
          pages are visited and roughly how many people visit, using cookies
          and similar technology. This is standard website analytics,
          separate from the Mac app described above: it only runs in your
          browser while you're on this site, and it has no access to your
          Hue Bridge, your lights, or anything inside the app.
        </p>
        <p>
          These cookies are not set until you accept them in the cookie
          banner shown on your first visit. You can change your choice at
          any time using the "Cookie settings" link in the footer of any
          page, or opt out of Google Analytics entirely using{" "}
          <a
            href="https://tools.google.com/dlpage/gaoptout"
            className="text-neutral-900 underline underline-offset-2"
          >
            Google's browser add-on
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection heading="Children's privacy">
        <p>
          Lightly is not directed at children and does not knowingly collect
          any information from anyone, regardless of age — see above.
        </p>
      </LegalSection>

      <LegalSection heading="Changes to this policy">
        <p>
          If this policy ever changes — for example, if a future version of
          Lightly adds a feature that changes what's described here — we'll
          update this page and the "Last updated" date above.
        </p>
      </LegalSection>

      <LegalSection heading="Contact">
        <p>
          Questions about this policy? Reach out at{" "}
          <a href="mailto:help@lightlyapp.dev" className="text-neutral-900 underline underline-offset-2">
            help@lightlyapp.dev
          </a>
          .
        </p>
      </LegalSection>
    </LegalLayout>
  );
}

export default PrivacyPage;
