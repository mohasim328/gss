import hero from './assets/hero.jpeg'
import plant from './assets/plant.jpeg'
import biogas from './assets/biogas.jpeg'
import sustain from './assets/sustain.jpeg'
import globe from './assets/globe.jpeg'
import eco from './assets/eco.jpeg'
import solar from './assets/solar.jpeg'
import roof from './assets/roof.jpeg'

export const images = { hero, biogas, plant, sustain, globe, eco, solar, roof }

export const CONTACT = {
  email: 'info@gs-synergy.com',
  phone: '+91 9654176787',
  whatsapp: '919654176787',
  address: 'A 454 Near Milantra green hall sector 49 Noida Uttar Pradesh- 201301',
}

// TODO: put real profile URLs
export const SOCIAL = { twitter: '#', facebook: '#', youtube: '#', linkedin: '#' }

export const footerText = 'In addition to providing professional assessments and strategies to improve efficiency and compliance, Green Sphere Synergy Pvt. Ltd. specializes in auditing green and sustainable energy practices.'

export const about = {
  text: 'Green Sphere Synergy endeavors to provide services in the areas of Process Safety & Risk, Sustainability, Electrical Safety Audit, Environmental Consultancy and Trainings with the international quality standards and best in the industry.',
  commitment: 'The company is committed to the safety of People, Public, Plant and Environment in all its activities.',
  mission: 'To provide innovative and effective solutions that promote Safety, and foster a culture of environmental responsibility. We aim to create a safer, cleaner, and more sustainable future for all.',
  vision: 'To be a globally recognized, reputable, and accountable company that adds value for all parties involved.',
}

export const pillars = [
  ['People', 'The workers and professionals who run your operations every day.'],
  ['Public', 'The communities living and working around your facility.'],
  ['Plant', 'Your facilities, equipment and process assets.'],
  ['Environment', 'The air, land and water your activities touch.'],
]

export const areas = ['Process Safety & Risk', 'Sustainability', 'Electrical Safety Audit', 'Environmental Consultancy', 'Trainings']

export const services = [
  {
    slug: 'process-safety',
    title: 'Process Safety Services',
    short: 'Prevent large-scale fires, explosions and chemical accidents in process plants.',
    image: plant,
    tagline: 'Preventing fires, explosions and chemical accidents before they happen.',
    overview: [
      'Process Safety is an interdisciplinary engineering domain that focuses on the study, prevention and management of large-scale fires, explosions and chemical accidents in process plants and other facilities dealing with hazardous and flammable materials.',
      'These facilities include refineries, oil and gas production installations and other industrial sites where hazardous and flammable substances are handled. Our studies range from early-stage hazard screening to detailed quantitative analysis and emergency planning.',
    ],
    sections: [
      { id: 'hira', name: 'Hazard Identification and Risk Analysis (HIRA)',
        text: 'HIRA includes all activities involved in identifying hazards, understanding potential incident scenarios, identifying safeguards and evaluating risk to people, the environment, property and business. It covers the entire spectrum of risk analysis, from qualitative to quantitative.',
        pointsTitle: 'What HIRA covers',
        points: ['Identifying hazards across processes, equipment and operations', 'Understanding credible incident scenarios and how they develop', 'Identifying the safeguards already in place', 'Evaluating risk to people, the environment, property and business', 'Recommending prevention and mitigation measures'],
        note: 'The purpose of HIRA is to reduce the likelihood and/or minimize the consequences of uncontrolled releases and other safety or environmental incidents within the organization\u2019s risk tolerance criteria.' },
      { id: 'qra', name: 'Quantitative Risk Assessment (QRA)',
        text: 'QRA is a systematic approach for analyzing and managing risk that helps organizations make informed, data-driven decisions to minimize adverse outcomes. It uses numerical values and statistical techniques to estimate both the probability of different adverse events and the magnitude of their consequences.',
        pointsTitle: 'Where it applies',
        points: ['Industrial processes and equipment failure', 'Chemical spills and pollution', 'Natural disasters', 'Finance and health care, where the same logic of probability and consequence holds'],
        stepsTitle: 'How a QRA typically proceeds',
        steps: ['Identify hazards and define release scenarios', 'Estimate how often each scenario could occur', 'Model the consequences of each scenario', 'Combine frequency and consequence into a measure of risk', 'Compare the result against risk criteria', 'Recommend measures to reduce risk where needed'] },
      { id: 'alarp', name: 'ALARP (As Low As Reasonably Practicable) Demonstration',
        text: 'ALARP is a principle used in the regulation and management of safety-critical systems. The idea is to reduce risk to a level as low as reasonably practicable, meaning the cost, time and effort of reducing it further would be grossly disproportionate to the benefit gained.',
        pointsTitle: 'The three regions of risk',
        points: ['Intolerable: risk must be reduced whatever the cost', 'Tolerable if ALARP: risk is reduced until further effort is grossly disproportionate to the benefit', 'Broadly acceptable: risk is low and controls are simply maintained'],
        note: 'An ALARP demonstration documents why the measures in place are enough, and why further reduction is not reasonably practicable.' },
      { id: 'pha', name: 'Process Hazard Analysis (PHA)',
        text: 'PHA is a systematic approach used to identify and evaluate potential hazards associated with industrial processes. Its primary goal is to prevent accidents and improve overall process safety by proactively managing and mitigating risk.',
        pointsTitle: 'Benefits of PHA',
        points: ['Improved safety: prevents accidents and protects workers and the environment', 'Regulatory compliance: supports OSHA Process Safety Management (PSM), OISD standards and PNGRB regulations', 'Sustainable practice: processes are designed and operated safely', 'Crisis management: fewer incidents that could damage the organization\u2019s reputation'] },
      { id: 'hazop', name: 'Hazard and Operability (HAZOP) Study',
        text: 'HAZOP is a detailed and systematic technique used to identify potential hazards and operability problems in a process or system. It focuses on deviations from the design intent that could lead to hazardous situations.',
        pointsTitle: 'Methodology',
        points: ['Guidewords such as "No", "More", "Less" and "As well as" are applied to each part of the process', 'A multidisciplinary team brings diverse expertise for a comprehensive analysis', 'Each process step is examined for deviations and their potential consequences'] },
      { id: 'hazid', name: 'Hazard Identification (HAZID) Study',
        text: 'HAZID is a proactive approach used to identify potential hazards early in the design or operational phase of a project. It aims to uncover all possible hazards, including those that are not immediately apparent.',
        pointsTitle: 'Methodology',
        points: ['Scenario analysis considers deviations from normal operating conditions', 'A broad scope, typically at an early stage, covers a wide range of hazards, causes and consequences', 'A multidisciplinary team ensures a thorough assessment'] },
      { id: 'erdmp', name: 'Emergency Response and Disaster Management Plan (ERDMP)',
        text: 'The ERDMP Regulations, 2010 were established by the Petroleum and Natural Gas Regulatory Board (PNGRB) in India. They provide a comprehensive framework for managing emergencies and disasters in the petroleum and natural gas sector, and we prepare plans in line with them.' },
      { id: 'onsite', name: 'On-Site Emergency Plan',
        text: 'An on-site emergency plan is designed to handle emergencies that occur within the premises of a facility.',
        pointsTitle: 'Key elements',
        points: ['Risk assessment: identifying potential hazards and the risks associated with them', 'Emergency procedures: evacuation routes, emergency shutdown procedures and first aid measures', 'Roles and responsibilities: incident controllers, emergency coordinators and other personnel', 'Communication: clear channels within the facility for timely information'] },
      { id: 'offsite', name: 'Off-Site Emergency Plan',
        text: 'An off-site emergency plan is designed to manage emergencies that extend beyond the facility\u2019s premises and may affect the surrounding community.',
        pointsTitle: 'Key elements',
        points: ['Coordination with local authorities, emergency services and community organizations', 'Public information on potential hazards and the actions to take in an emergency', 'Evacuation plans for surrounding areas, including transport and shelter', 'Medical support: facilities prepared to handle casualties and provide treatment'] },
      { id: 'hac', name: 'Hazardous Area Classification (HAC)',
        text: 'HAC is a critical safety assessment used to identify and document areas within a facility where a flammable or explosive atmosphere may be present. It determines the precautions needed to prevent ignition sources that could lead to fires or explosions.',
        stepsTitle: 'Methodology',
        steps: ['Identify point sources', 'Determine the grade of release', 'Determine the fluid category', 'Establish the zone classification', 'Determine the hazard radius', 'Determine the gas group and temperature class', 'Mark the zones on the layout'] },
    ],
  },
  {
    slug: 'sustainability',
    title: 'Sustainability Services',
    short: 'Sustainability reports developed as per GRI Standards and AccountAbility Principles.',
    image: sustain,
    tagline: 'Report your impact clearly, credibly and to recognized standards.',
    overview: [
      'Sustainability reporting helps companies, investors and NGOs share their performance and impact on a wide range of sustainability topics, including environmental footprint, greenhouse gas (GHG) emissions, materials and resource use, and supply chain sustainability.',
      'Sustainability reports are the primary way organizations publicly communicate their environmental risks, opportunities and practices to stakeholders such as investors, government regulators, partners, employees and customers, so each can make informed decisions.',
    ],
    sections: [
      { id: 'topics', name: 'What a sustainability report covers',
        text: 'A report gives stakeholders one place to see how an organization performs and what impact it has.',
        points: ['Environmental footprint', 'Greenhouse gas (GHG) emissions', 'Materials and resource use', 'Supply chain sustainability'] },
      { id: 'audience', name: 'Who reads it',
        text: 'Each group uses the report to make its own decisions.',
        points: ['Investors', 'Government regulators', 'Partners', 'Employees', 'Customers'] },
      { id: 'gri', name: 'Reporting as per GRI Standards',
        text: 'We help clients develop their sustainability report as per the GRI Standards, the widely used framework for reporting an organization\u2019s impacts.',
        pointsTitle: 'Qualities a GRI-based report aims for',
        points: ['Accuracy and balance', 'Clarity and comparability', 'Completeness and sustainability context', 'Timeliness and verifiability'] },
      { id: 'accountability', name: 'AccountAbility Principles',
        text: 'Alongside GRI, we apply the AccountAbility Principles, which focus on how an organization listens to stakeholders and acts on what it hears.',
        pointsTitle: 'The four principles',
        points: ['Inclusivity: involving stakeholders in the response to sustainability issues', 'Materiality: focusing on the issues that matter most to the organization and its stakeholders', 'Responsiveness: acting on those issues', 'Impact: understanding and managing the organization\u2019s effects'] },
      { id: 'process', name: 'How a report comes together',
        text: 'The route from raw data to a published report follows a clear order.',
        stepsTitle: 'Reporting process',
        steps: ['Define the scope and reporting period', 'Engage stakeholders', 'Identify the material topics', 'Collect and verify the data', 'Draft and review the report', 'Publish and communicate it'] },
    ],
  },
  {
    slug: 'electrical-safety',
    title: 'Electrical Safety Audit',
    short: 'A full evaluation of electrical systems, from documents to thermography.',
    image: solar,
    tagline: 'Find electrical hazards before they find you.',
    overview: [
      'An electrical safety audit is a comprehensive evaluation of an organization\u2019s electrical systems and practices. Its primary purpose is to identify potential hazards, ensure compliance with regulations and recommend corrective actions to mitigate risk.',
    ],
    sections: [
      { id: 'documents', name: 'Documentation Review',
        text: 'The audit starts on paper, by examining how the electrical system is documented and maintained.',
        points: ['One-line diagrams', 'Maintenance records', 'Previous audit reports'] },
      { id: 'inspection', name: 'On-Site Inspection',
        text: 'A detailed inspection of the installed electrical equipment, checked against what the documents say.',
        points: ['Wiring', 'Electrical panels', 'Machinery', 'Safety equipment'] },
      { id: 'thermography', name: 'Infrared Thermography',
        text: 'Infrared cameras detect abnormal temperature variations, which can indicate developing faults before they cause failures.',
        points: ['Overheating components', 'Loose connections'] },
      { id: 'risk', name: 'Risk Assessment',
        text: 'Findings are turned into a clear view of electrical risk, based on factors that affect how likely a fault is.',
        pointsTitle: 'Factors considered',
        points: ['Equipment age', 'Environmental conditions', 'Usage frequency'] },
      { id: 'actions', name: 'Compliance and corrective actions',
        text: 'The audit ends with recommendations: what to fix, so that the installation meets regulations and risk is reduced.' },
    ],
  },
  {
    slug: 'environmental',
    title: 'Environmental Services',
    short: 'Hazardous waste management, climate action and environmental outreach.',
    image: globe,
    tagline: 'Practical environmental consultancy for industry and the communities around it.',
    overview: [
      'Our environmental services help organizations handle their environmental responsibilities, from managing hazardous materials to reducing emissions and building awareness of sustainable practices.',
    ],
    sections: [
      { id: 'waste', name: 'Hazardous Waste Management',
        text: 'Handling and disposing of hazardous materials in a way that prevents harm to people and the environment.',
        stepsTitle: 'A typical waste route',
        steps: ['Identify the waste', 'Segregate and store it safely', 'Transport it correctly', 'Treat or dispose of it responsibly'] },
      { id: 'education', name: 'Environmental Education and Outreach',
        text: 'Educating the public and businesses about environmental issues and encouraging sustainable practices.' },
      { id: 'climate', name: 'Climate Change Mitigation and Adaptation',
        text: 'Implementing strategies to reduce greenhouse gas emissions and to adapt to the impacts of climate change.',
        pointsTitle: 'Two sides of climate action',
        points: ['Mitigation: reducing greenhouse gas emissions', 'Adaptation: adjusting to the impacts of climate change'] },
    ],
  },
]

export const standards = [
  ['GRI Standards', 'The framework we use for sustainability reports.'],
  ['AccountAbility Principles', 'Guide stakeholder engagement in our reporting work.'],
  ['OSHA Process Safety Management', 'A compliance reference for process hazard analysis.'],
  ['OISD Standards', 'Oil industry safety standards referenced in PHA.'],
  ['PNGRB Regulations', 'Including the ERDMP Regulations, 2010.'],
]

// TODO: add certificates, e.g. { name: 'ISO 9001:2015', note: 'Quality Management' }
export const certifications = []

export const product = {
  title: 'Residential Solar',
  intro: 'Solar panels capture sunlight and convert it into electricity. How that electricity is used and stored depends on whether your system is connected to the utility grid.',
  types: [
    { id: 'on-grid', name: 'On Grid Solar Power', tag: 'Tied to your local utility\u2019s grid',
      text: 'An on-grid solar system is tied to your local utility\u2019s grid. This is what most residential homes use, because you are covered if your system under- or over-produces compared with your varying energy needs.',
      points: ['Your utility system acts as your battery space', 'Excess energy is sent to the power company, building credit through net metering that you can cash out at the end of the year', 'No expensive battery back-up system is needed to store surplus energy'] },
    { id: 'off-grid', name: 'Off Grid Solar Power', tag: 'Independent of the electrical grid',
      text: 'An off-grid solar system functions independently from the electrical grid, providing a self-sufficient power source. It is designed to generate and store enough energy to fully meet a household\u2019s electricity needs without relying on external power.',
      points: ['Panels capture sunlight and convert it into electricity, stored in batteries for when the sun isn\u2019t shining', 'Charge controllers manage the flow of energy so batteries charge efficiently and safely', 'The inverter turns stored DC electricity into AC for standard household appliances', 'The comprehensive equipment needed can be quite expensive'] },
  ],
  compare: [
    ['Connection', 'Tied to the utility grid', 'Independent of the grid'],
    ['Battery storage', 'Not required; the grid acts as your battery', 'Required to store energy'],
    ['Excess energy', 'Sent to the grid for net-metering credit', 'Stored in batteries'],
    ['Shortfall in production', 'Covered by the grid', 'Must be met by the stored energy'],
    ['Equipment cost', 'No expensive battery back-up', 'Comprehensive setup can be expensive'],
  ],
  flow: ['Solar panels', 'Solar wire (DC)', 'DCDB', 'Inverter', 'ACDB', 'Net meter', 'Grid and home loads'],
  groups: [
    ['Generate', [['Solar Panel', 'The main component of the system. Panels capture solar energy and convert it into electrical energy, and make up more than 50% of the total cost of a solar system.']]],
    ['Convert', [['Solar Inverter', 'At the heart of a grid-connected system, the inverter extracts as much DC power as possible from the array and converts it into AC at the right voltage and frequency for the grid or domestic loads.']]],
    ['Connect and distribute', [
      ['Solar Wire', 'Carries electricity from the panels to the inverter. Solar wire comes as DC wire and AC wire.'],
      ['DCDB / ACDB', 'The DC distribution board connects panel output to the inverter input. The AC distribution board distributes inverter power to the AC load through an energy meter.']]],
    ['Support', [
      ['Panel Stand', 'The skeletal structure that holds the panels in position, usually aluminium or galvanized iron, fixed or sun-tracking. A low-quality stand risks the panels falling and heavy loss.'],
      ['Installation Accessories', 'Wires, cabling, mounting structures, junction boxes and more.']]],
    ['Protect', [
      ['Earthing Kit', 'Protects the system from thunder and electrical faults.'],
      ['Lightning Arrestor', 'Protects the system from lightning.'],
      ['Safety Equipment', 'Surge arrestor, circuit breaker and grounding methods that guard against damage and faulty conditions.']]],
    ['Measure', [['Net Meter & Solar Meter', 'Net metering is a billing agreement between utilities and customers that lets small renewable systems connect to the grid. The meter keeps the reading used to claim credit in future electricity bills.']]],
  ],
}

export const menu = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Services', to: '/services', children: services.map((s) => ({ label: s.title.replace('Electrical Safety Audit', 'Electrical Services'), to: `/services/${s.slug}` })) },
  { label: 'Certification', to: '/certification' },
  { label: 'Product', to: '/product' },
  { label: 'Contact Us', to: '/contact' },
]
