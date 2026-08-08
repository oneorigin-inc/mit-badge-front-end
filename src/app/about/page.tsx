'use client';

import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';


interface AboutSection {
  heading: string;
  title: string;
  subtitle: string;
  text: string;
  link?: { href: string; label: string };
}

export default function AboutPage() {
  const router = useRouter();

  const Link = ({ href, label }: { href: string; label: string }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-primary font-bold"
    >
      {label}
    </a>
  );

  const aboutContent: AboutSection[] = [
    {
      heading: "About the Credential Co-writer Project",
      title: "",
      subtitle: "",
      text: `The Credential Co-writer was developed through a collaborative effort led by the Digital Credentials Consortium (DCC) and funded by Walmart. The DCC is a global network of postsecondary education institutions working together advancing the understanding and effective use of portable, verifiable credentials in higher education through technology leadership, educational outreach, research and advocacy. Collaborators on the Credential Co-writer project also include OneOrigin, Western Governors University, Open edX and George Washington University LAiSER.`
    },
    {
      heading: "",
      title: "",
      subtitle: "",
      text: `The code base for the Credential Co-writer small learning model, badge image generation service and the demo site are entirely open source and available for implementation and customization on Github. It is also available as an extension on the Open edX platform. `
    },
    {
      heading: "About Open Badges 3.0",
      title: "",
      subtitle: "",
      text: `Though the Credential Co-writer could be developed further to work with a number of different standards, this project focuses on authoring credentials aligned with 1Edtech’s Open Badges 3.0 (OBv3). This standard offers significant advantages to traditional paper or PDF credentials or web hosted badges including:

- Digital signatures which offer trust and transparency
- Learner controlled access to data for sharing 
- Structured data and portability to avoid vendor lock in 
- Capability for rich metadata describing skills and competencies

OBv3 credential metadata has both required and optional fields including criteria, description, alignments, and badge image. This data conveys much more valuable information about the credential holders skills and abilities. However, for the issuer, the process for designing and authoring this customizable information can be a time consuming manual undertaking, especially for organizations who offer tens of thousands of credentials. The Credential Co-writer harnesses the power of generative AI to streamline and simplify this process.`
    },
    {
      heading: "What models we used",
      title: "",
      subtitle: "",
      text: `The Credential Co-writer is based primarily on the open source Microsoft Phi-4 Mini Instruct which has been fine tuned, trained on data from a number of sources, and available under the MIT License. Training data was obtained from publicly available credential data from Credential Engine, public skills and competencies frameworks, and contributions from participating institutions within and beyond the DCC network.`
    },
    {
      heading: "About LAiSER",
      title: "",
      subtitle: "",
      text: `The Credential Co-writer enables the option to connect to LAiSER an AI-powered skills extraction tool developed by George Washington University. LAiSER identities and parses skills from human readable text linking them to an evolving skills database.`,
      link: { href: 'https://laiser.gwu.edu/', label: 'To learn more about LAiSER, visit their website.' }
    }
  ];

  return (
    <main id="main-content" className="bg-gray-50 min-h-screen">
      <div className="container mx-auto p-4 md:p-8">
        <div className="relative flex flex-col gap-4 mb-6 md:flex-row md:items-center md:justify-center">
          <Button
            variant="outline"
            onClick={() => router.push('/')}
            className="flex-shrink-0 md:absolute md:left-0"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            <span className="hidden sm:inline">Back</span>
            <span className="sm:hidden">Back</span>
          </Button>
 
          <h1 className="text-2xl md:text-3xl font-headline font-bold text-gray-900 text-center">
            About the Credential Co-writer
          </h1>
        </div>
      </div>

      <div className="container mx-auto p-2 md:p-2 max-w-4xl">
      
          <section className="space-y-4 mb-8">
            <h2 className="text-xl font-semibold text-foreground">About the Credential Co-writer Project</h2> 
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-body whitespace-pre-wrap">
                The Credential Co-writer was developed through a collaborative effort led by the Digital Credentials Consortium (DCC) and funded by Walmart. The DCC is a global network of postsecondary education institutions working together advancing the understanding and effective use of portable, verifiable credentials in higher education through technology leadership, educational outreach, research and advocacy. Collaborators on the Credential Co-writer project also include OneOrigin, Western Governors University, Open edX and George Washington University LAiSER.
              </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-body whitespace-pre-wrap">
                The code base for the Credential Co-writer 
                <Link href="https://github.com/digitalcredentials/mit-slm" label=" small learning model" />, 
                <Link href="https://github.com/digitalcredentials/mit-badge-image-generation" label=" badge image generation service " />and the 
                <Link href="https://github.com/digitalcredentials/credential-co-writer-demo-site" label=" demo site " />
                 are entirely open source and available for implementation and customization on Github. It is also available as an extension on the Open edX platform. 
              </p>
          </section>
      
         <section className="space-y-4 mb-8">
            <h2 className="text-xl font-semibold text-foreground">About OpenBadges 3.0</h2> 

              <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-body whitespace-pre-wrap">
                Though the Credential Co-writer could be developed further to work with a number of different standards, this project focuses on authoring credentials aligned with 1Edtech’s <Link href="https://www.1edtech.org/standards/open-badges" label="Open Badges 3.0 (OBv3)" />. This standard offers significant advantages to traditional paper or PDF credentials or web hosted badges including:

                 </p>

                 <ul className="list-disc list-inside text-sm md:text-base text-muted-foreground leading-relaxed font-body whitespace-pre-wrap pl-5">
                  <li>Digital signatures which offer trust and transparency</li>
                  <li>Learner controlled access to data for sharing</li>
                  <li>Structured data and portability to avoid vendor lock in</li>
                  <li>Capability for rich metadata describing skills and competencies</li>
                </ul>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-body whitespace-pre-wrap">
                OBv3 credential metadata has both required and optional fields including criteria, description, alignments, and badge image. This data conveys much more valuable information about the credential holders skills and abilities. However, for the issuer, the process for designing and authoring this customizable information can be a time consuming manual undertaking, especially for organizations who offer tens of thousands of credentials. The Credential Co-writer harnesses the power of generative AI to streamline and simplify this process. 

                </p>
          </section>

    <section className="space-y-4 mb-8">
            <h2 className="text-xl font-semibold text-foreground">How we built the Credential Co-writer</h2> 
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-body whitespace-pre-wrap">
                The Credential Co-writer is based primarily on the open source Microsoft Phi-4 Mini Instruct which has been fine tuned, trained on data from a number of sources, and available under the MIT License. A full list of models considered and analysed is available <Link href="https://co-writer.dcconsortium.org/assets/DCC-Credential-Co-writer-Models.pdf" label="here"/>.
                 </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-body whitespace-pre-wrap">
                Training data included publicly available credential and course data available from universities, in particular WGU’s competency based curriculum, Credential Engine, public skills and competencies frameworks, and contributions from participating institutions within and beyond the DCC network  This data was subsequently normalized, transformed, and converted into a standardized JSON format that establishes correlations between badges and their associated courses.
                </p>
          </section>

              <section className="space-y-4 mb-8">
            <h2 className="text-xl font-semibold text-foreground">About the project team</h2> 
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-body whitespace-pre-wrap">
                The <Link href="https://digitalcredentials.mit.edu/" label="Digital Credentials Consortium (DCC)" /> is a global network of postsecondary education institutions working to advance the understanding and use of portable, verifiable digital credentials in higher education through software development and implementation, technology leadership, research and advocacy.
                 </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-body whitespace-pre-wrap">
                <Link href="https://openedx.org/" label="Open edX" /> at Axim Collaborative is an open source learning management system platform for hosting online learning programs. The Open edX platform provides the learner-centric, massively scalable learning technology behind it. Originally envisioned for MOOCs, Open edX platform has evolved into one of the leading learning solutions catering to Higher Ed, enterprise, and government organizations alike. Open edX has developed an extension enabling platform users to leverage the Credential Co-writer for credentialing their learning programs.
                </p>
<p className="text-sm md:text-base text-muted-foreground leading-relaxed font-body whitespace-pre-wrap">
  <Link href="https://www.wgu.edu/" label="Western Governors University (WGU)" /> is a 100% online university with an innovative competency based model that unlocks pathways for economic mobility at scale. WGU provided course, competency and learning outcome data that helped to train the Credential Co-writer generative AI model and tested the Open edX plugin with their own credentialing use case.
                 </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-body whitespace-pre-wrap">
                The Credential Co-writer enables the option to connect to LAiSER an AI-powered skills extraction tool developed by <Link href="https://www.gwu.edu/" label="George Washington University" />. LAiSER identities and parses skills from human readable text linking them to an evolving skills database. To learn more about LAiSER <Link href="https://laiser.gwu.edu/" label="visit their website" />.
                </p>


          </section>

              <section className="space-y-4 mb-8">
            <h2 className="text-xl font-semibold text-foreground">Using the Credential Co-writer with Open edX</h2> 
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-body whitespace-pre-wrap">
                The Credential Co-writer is available as an extension on the Open edX platform. Instructions for how to install the plug-in can be found <Link href="https://github.com/eduNEXT/openedx-ai-badges/blob/main/docs/how-tos/generate_badges_with_dcc_models.rst" label="here" />. Prior to installing the plug-in, please read the <Link href="https://docs.openedx.org/projects/openedx-ai-extensions/en/latest/index.html" label="Open edX AI Extensibility Framework" />.
                 </p>
          </section>

      </div>
    </main>
  );
}

