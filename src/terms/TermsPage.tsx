import { LegalLayout, LegalSection } from "../components/LegalLayout";

function TermsPage() {
  return (
    <LegalLayout title="Terms of Use" lastUpdated="December 7, 2026">
      <p className="text-sm leading-relaxed text-neutral-600">
        These terms cover your use of the Lightly Mac app. By downloading or
        using Lightly, you agree to them. If you don't agree, please don't
        use the app.
      </p>

      <LegalSection heading="License">
        <p>
          We grant you a personal, non-exclusive, non-transferable license to
          use Lightly on devices you own or control, for your own personal,
          non-commercial use, subject to these terms and the usage rules in
          Apple's App Store Terms of Service.
        </p>
      </LegalSection>

      <LegalSection heading="Acceptable use">
        <p>
          Lightly is provided for controlling your own Philips Hue lighting
          setup. You agree not to reverse engineer, decompile, redistribute,
          or resell the app, or use it in any way that violates applicable
          law or infringes anyone else's rights.
        </p>
      </LegalSection>

      <LegalSection heading="Third-party trademarks">
        <p>
          Lightly is an independent, third-party app and is not made,
          endorsed, or affiliated with Signify Holding or Philips Hue.
          "Philips Hue" and related marks are the property of their
          respective owners. Lightly communicates with your Hue Bridge using
          its published local API.
        </p>
      </LegalSection>

      <LegalSection heading="No warranty">
        <p>
          Lightly is provided "as is," without warranties of any kind, express
          or implied, including any warranty of merchantability, fitness for
          a particular purpose, or non-infringement. We don't guarantee that
          the app will be uninterrupted, error-free, or compatible with every
          Hue Bridge, firmware version, or network configuration.
        </p>
      </LegalSection>

      <LegalSection heading="Limitation of liability">
        <p>
          To the fullest extent permitted by law, we are not liable for any
          indirect, incidental, or consequential damages arising from your
          use of, or inability to use, Lightly — including any lighting
          behavior you didn't expect or intend.
        </p>
      </LegalSection>

      <LegalSection heading="Termination">
        <p>
          You may stop using Lightly and delete it at any time. We may update
          or discontinue the app at our discretion; these terms survive to
          the extent they'd reasonably need to.
        </p>
      </LegalSection>

      <LegalSection heading="Changes to these terms">
        <p>
          We may update these terms from time to time. Continuing to use
          Lightly after a change means you accept the updated terms. We'll
          update the "Last updated" date above whenever that happens.
        </p>
      </LegalSection>

      <LegalSection heading="Credits">
        <p>
          Lightly's interface is built with React, styled with{" "}
          <a
            href="https://tailwindcss.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-900 underline underline-offset-2"
          >
            Tailwind CSS
          </a>
          , and uses Radix UI and Framer Motion for accessible, animated
          components, with icons from Lucide.
        </p>
        <p>
          The glass effects throughout the app come from{" "}
          <a
            href="https://liquidglass.onemorethink.dev/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-900 underline underline-offset-2"
          >
            Liquid Glass UI
          </a>{" "}
          by Bilal Gürsen, used under its MIT license.
        </p>
        <p>
          Text is set in{" "}
          <a
            href="https://fonts.google.com/specimen/Geist"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-900 underline underline-offset-2"
          >
            Geist
          </a>{" "}
          and{" "}
          <a
            href="https://fonts.google.com/specimen/Bricolage+Grotesque?preview.script=Latn"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-900 underline underline-offset-2"
          >
            Bricolage Grotesque
          </a>
          , both from Google Fonts.
        </p>
      </LegalSection>

      <LegalSection heading="Contact">
        <p>
          Questions about these terms? Reach out at{" "}
          <a href="mailto:help@lightlyapp.dev" className="text-neutral-900 underline underline-offset-2">
            help@lightlyapp.dev
          </a>
          .
        </p>
      </LegalSection>
    </LegalLayout>
  );
}

export default TermsPage;
