// Work history for the About page. It follows the owner's résumé, whose source is
// resume/resume.html and whose published copy is static/resume.pdf (see
// docs/content.md and docs/portfolio.md). Employers, titles, dates and figures are
// the owner's statements: keep this file and the résumé saying the same thing, and
// change either only from the owner's word or fresh evidence.
export interface Role {
  title: string;
  employer: string;
  place: string;
  dates: string;
  points: readonly string[];
}

export const roles: readonly Role[] = [
  {
    title: 'IT Director',
    employer: 'Imaging Services Inc.',
    place: 'Remote',
    dates: 'April 2024 – Present',
    points: [
      'Direct all IT operations and manage the technical support department: remote monitoring and management, cloud backup, and the help desk.',
      'Built an AI-agent back office, in daily use since November 2026, that answers customer email, sends quotes and estimates, prepares renewal invoices, follows up on unpaid invoices, and keeps the support-contract tracker current. Anything that changes what a customer pays waits for my approval.',
      'Wrote the Python tool behind it (30 commands, 360 automated tests), which reconciles QuickBooks Online against the contract and calibration trackers, and retired HubSpot by moving its records into QuickBooks.',
      'Self-host RustDesk remote support for the whole company: the relay, a customer download site with a preconfigured Windows client, and weekly installer builds verified by checksum and code signature.',
      'Designed and built the company’s replacement website, thirteen pages on SvelteKit and PostgreSQL, now in team review with the move off WordPress built and rehearsed.',
      'Design and manage cloud backup and disaster recovery, and serve as the main escalation point for support calls across hardware, software, networking, and vendor systems.',
      'Hire, train, and lead the support team, and write its process documentation.',
    ],
  },
  {
    title: 'Technical Lead / Tier 2 Engineer',
    employer: 'Lightspeedvoice',
    place: 'Remote',
    dates: 'April 2023 – April 2024',
    points: [
      'Led Tier 2 escalation for a cloud VoIP platform: SIP trunking, networking, and provisioning problems across business customers.',
      'Built internal tooling and automation for provisioning, diagnostics, and customer onboarding.',
      'Mentored junior technicians in troubleshooting, VoIP protocols, and network diagnostics.',
      'Worked directly with engineering to reproduce and resolve platform defects.',
    ],
  },
  {
    title: 'X-Ray Service Engineer',
    employer: 'Browns Medical Imaging',
    place: 'Field, Southeast US',
    dates: 'January 2022 – December 2022',
    points: [
      'Installed, calibrated, and repaired diagnostic X-ray systems at hospitals and medical facilities as a solo field engineer.',
      'Troubleshot imaging hardware, embedded Windows systems, DICOM networking, and proprietary medical software.',
      'Trained physicians and radiologic technologists to operate and maintain their systems.',
      'Kept a first-visit resolution rate above 95% across a territory of more than 50,000 miles of travel a year.',
    ],
  },
  {
    title: 'Support Engineer, then Tier 2 Support Engineer',
    employer: '20/20 Imaging (Konica Minolta Healthcare)',
    place: 'Crystal Lake, IL',
    dates: 'April 2016 – December 2021',
    points: [
      'Promoted to Tier 2 for technical work across the development, QA, and infrastructure teams.',
      'Built a one-click deployment script that cut a two-hour system installation to under 20 minutes, saving more than 200 engineering hours a year.',
      'Wrote a diagnostic utility that resolved most recurring system issues in a single run.',
      'Owned every operating-system image build for the organization: creation, versioning, and distribution.',
      'Led QA testing for new software releases and X-ray system integrations, and built the knowledge base shared by support and development.',
    ],
  },
  {
    title: 'Software/Hardware Support Technician',
    employer: 'VITIL Solutions',
    place: 'Sarasota, FL',
    dates: 'March 2015 – January 2016',
    points: [
      'Tier 1 and 2 desktop support for Sarasota County Government, the School Board, and Seminole County Government, handling 30 or more calls a day.',
      'Carried out mass hardware deployments to schools and government facilities: imaging, configuration, asset tracking, and software provisioning.',
    ],
  },
];
