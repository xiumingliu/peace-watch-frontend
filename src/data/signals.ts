import { Signal, ChatMessage } from '@/types';

export const signals: Signal[] = [
  {
    id: 'sig-01',
    title: 'Escalating clashes along northern border',
    location: 'Kharkiv, Ukraine',
    coords: { lat: 49.9935, lon: 36.2304 },
    severity: 5,
    peopleAffected: 850000,
    impactScore: 0.86,
    tags: ['conflict', 'displacement'],
    summary:
      'Satellite and social feeds indicate renewed shelling with infrastructure damage and temporary population movements toward central regions.',
    sources: [
      {
        name: 'UN OCHA Flash Update',
        summary: 'Reports on shelling intensity and emergency shelter needs across Kharkivska oblast.',
        time: '2h ago'
      },
      {
        name: 'Reuters Live Blog',
        summary: 'Confirms closure of major crossings and spike in logistics disruption.',
        url: 'https://example.com/reuters',
        time: '3h ago'
      }
    ],
    updated: '10 minutes ago'
  },
  {
    id: 'sig-02',
    title: 'Sudden seismic event near coastal belt',
    location: 'Antofagasta, Chile',
    coords: { lat: -23.65, lon: -70.4 },
    severity: 4,
    peopleAffected: 240000,
    impactScore: 0.64,
    tags: ['earthquake', 'infrastructure'],
    summary:
      'Preliminary 6.1 magnitude quake detected; early telemetry suggests limited tsunami risk but potential port disruptions.',
    sources: [
      {
        name: 'USGS ShakeMap',
        summary: 'Magnitude and depth confirmed; intensity level IV-V in urban clusters.',
        time: '35m ago'
      },
      {
        name: 'Local Gov SitRep',
        summary: 'Road inspections underway; minor power outages in inland communities.',
        time: '55m ago'
      }
    ],
    updated: '20 minutes ago'
  },
  {
    id: 'sig-03',
    title: 'Drought pressures on food supply chain',
    location: 'Nairobi, Kenya',
    coords: { lat: -1.2864, lon: 36.8172 },
    severity: 3,
    peopleAffected: 1200000,
    impactScore: 0.53,
    tags: ['drought', 'food-security'],
    summary:
      'Rainfall deficits continue; staple prices up 14% month-over-month with localized livestock losses.',
    sources: [
      {
        name: 'FEWS NET',
        summary: 'IPC Phase 3 projected for northern counties if rains remain below seasonal norms.',
        time: '1d ago'
      },
      {
        name: 'Ministry of Agriculture',
        summary: 'Emergency fodder distribution planned; monitoring cross-border grain flows.',
        time: '18h ago'
      }
    ],
    updated: '1 hour ago'
  },
  {
    id: 'sig-04',
    title: 'Tropical cyclone forming over Bay of Bengal',
    location: 'Chittagong, Bangladesh',
    coords: { lat: 22.3569, lon: 91.7832 },
    severity: 4,
    peopleAffected: 600000,
    impactScore: 0.72,
    tags: ['storm', 'evacuation'],
    summary:
      'JTWC model runs show probable landfall within 48 hours; coastal districts initiating staged evacuations.',
    sources: [
      {
        name: 'JTWC Advisory',
        summary: 'Track cone narrowed; sustained winds potentially exceeding 140 km/h.',
        time: '1h ago'
      },
      {
        name: 'Local Media',
        summary: 'Harbor authority suspends small vessel movements; shelter sites readied.',
        time: '50m ago'
      }
    ],
    updated: '25 minutes ago'
  },
  {
    id: 'sig-05',
    title: 'Political protests disrupting transport network',
    location: 'Paris, France',
    coords: { lat: 48.8566, lon: 2.3522 },
    severity: 2,
    peopleAffected: 300000,
    impactScore: 0.34,
    tags: ['protest', 'transport'],
    summary:
      'Coordinated demonstrations impacting rail hubs and access to key administrative districts.',
    sources: [
      {
        name: 'AFP Wire',
        summary: 'Turnout estimated at 70k; limited clashes reported; curfews not enacted.',
        time: '2h ago'
      },
      {
        name: 'Transit Authority',
        summary: 'Metro lines 4 and 13 experience intermittent closures; reroutes published.',
        time: '1h ago'
      }
    ],
    updated: '45 minutes ago'
  }
];

export const chatHistory: ChatMessage[] = [
  {
    id: 'm-01',
    role: 'user',
    content: 'Which regions need immediate humanitarian support today?',
    timestamp: '09:05 UTC'
  },
  {
    id: 'm-02',
    role: 'assistant',
    content:
      'Critical needs flagged in Kharkiv (shelter, medical logistics) and coastal Bangladesh (pre-landfall evacuations). Chile quake monitoring ongoing with limited requests so far.',
    timestamp: '09:06 UTC'
  },
  {
    id: 'm-03',
    role: 'user',
    content: 'Any emerging weather systems that may escalate?',
    timestamp: '09:08 UTC'
  },
  {
    id: 'm-04',
    role: 'assistant',
    content: 'Cyclone over Bay of Bengal trending toward Category 3; next track update in 1h.',
    timestamp: '09:09 UTC'
  }
];
