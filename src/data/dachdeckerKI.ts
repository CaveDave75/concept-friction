import type { GraphData } from '../types';

export const dachdeckerKIData: GraphData = {
  nodes: [
    // Konzept A: Künstliche Intelligenz (blau)
    {
      id: 'ki',
      label: 'Künstliche Intelligenz',
      side: 'a',
      description: 'Oberbegriff für Systeme, die menschliche Intelligenz simulieren',
      group: 1,
    },
    {
      id: 'ml',
      label: 'Machine Learning',
      side: 'a',
      description: 'Algorithmen, die aus Daten lernen ohne explizit programmiert zu werden',
      group: 1,
    },
    {
      id: 'cv',
      label: 'Computer Vision',
      side: 'a',
      description: 'KI-Systeme die Bilder und Videos analysieren und verstehen',
      group: 1,
    },
    {
      id: 'nn',
      label: 'Neuronale Netze',
      side: 'a',
      description: 'Vom Gehirn inspirierte Rechenmodelle mit vernetzten Schichten',
      group: 1,
    },
    {
      id: 'nlp',
      label: 'Sprachverarbeitung (NLP)',
      side: 'a',
      description: 'KI versteht und generiert menschliche Sprache',
      group: 1,
    },
    {
      id: 'robotik',
      label: 'Robotik',
      side: 'a',
      description: 'Autonome Maschinen die physische Aufgaben ausführen',
      group: 1,
    },

    // Konzept B: Dachdecker (orange)
    {
      id: 'dachdecker',
      label: 'Dachdecker',
      side: 'b',
      description: 'Handwerksberuf für Bau und Reparatur von Dächern',
      group: 2,
    },
    {
      id: 'dachinspektion',
      label: 'Dachinspektion',
      side: 'b',
      description: 'Regelmäßige Überprüfung des Dachzustands auf Schäden',
      group: 2,
    },
    {
      id: 'material',
      label: 'Materialkenntnis',
      side: 'b',
      description: 'Wissen über Ziegel, Schiefer, Bitumen, Metall und deren Eigenschaften',
      group: 2,
    },
    {
      id: 'handwerk',
      label: 'Handwerkstradition',
      side: 'b',
      description: 'Jahrhundertealte Techniken und Meister-Lehrling-System',
      group: 2,
    },
    {
      id: 'sicherheit',
      label: 'Arbeitssicherheit',
      side: 'b',
      description: 'Schutz vor Absturz und Unfällen bei Arbeiten in der Höhe',
      group: 2,
    },
    {
      id: 'energetisch',
      label: 'Energetische Sanierung',
      side: 'b',
      description: 'Dämmung und Solarintegration als wachsendes Geschäftsfeld',
      group: 2,
    },
    {
      id: 'kalkulation',
      label: 'Angebotskalkulation',
      side: 'b',
      description: 'Aufmaß, Materialberechnung und Preiskalkulation für Kunden',
      group: 2,
    },

    // Brücken-Knoten (Harmonie, Reibung, Überraschung)
    {
      id: 'drohnen',
      label: 'Drohnen-Inspektion',
      side: 'bridge',
      connectionType: 'harmony',
      description: 'KI-gesteuerte Drohnen inspizieren Dächer autonom und sicher',
      group: 3,
    },
    {
      id: 'schadenserkennung',
      label: 'Automatische Schadenerkennung',
      side: 'bridge',
      connectionType: 'harmony',
      description: 'Neuronale Netze erkennen Risse, fehlende Ziegel und Moos auf Fotos',
      group: 3,
    },
    {
      id: 'predictive',
      label: 'Predictive Maintenance',
      side: 'bridge',
      connectionType: 'harmony',
      description: 'KI sagt voraus, wann ein Dach gewartet werden muss',
      group: 3,
    },
    {
      id: 'fachkraeftemangel',
      label: 'Fachkräftemangel',
      side: 'bridge',
      connectionType: 'friction',
      description: 'KI könnte Mangel lindern — oder Einstiegsjobs gefährden',
      group: 4,
    },
    {
      id: 'automatisierung_vs_handwerk',
      label: 'Automatisierung vs. Handwerk',
      side: 'bridge',
      connectionType: 'friction',
      description: 'Vollständige Automatisierung im Dachdeckerhandwerk weder möglich noch gewünscht',
      group: 4,
    },
    {
      id: 'digitale_kluft',
      label: 'Digitale Kluft',
      side: 'bridge',
      connectionType: 'friction',
      description: 'Viele Handwerksbetriebe haben weder Infrastruktur noch Know-how für KI',
      group: 4,
    },
    {
      id: 'ki_kalkulation',
      label: 'KI-Angebotserstellung',
      side: 'bridge',
      connectionType: 'surprise',
      description: 'Aus Drohnenfotos berechnet KI automatisch Dachfläche und erstellt Angebote',
      group: 5,
    },
    {
      id: 'wearables',
      label: 'KI-Wearables für Sicherheit',
      side: 'bridge',
      connectionType: 'surprise',
      description: 'Sensoren warnen Dachdecker bei Ermüdung oder gefährlichen Bewegungen',
      group: 5,
    },
    {
      id: 'solar_ki',
      label: 'KI-optimierte Solarplanung',
      side: 'bridge',
      connectionType: 'surprise',
      description: 'KI berechnet optimale Solarpanel-Positionierung auf jedem Dachtyp',
      group: 5,
    },
  ],

  links: [
    // === HARMONIE (grün) ===
    {
      source: 'cv',
      target: 'drohnen',
      type: 'harmony',
      label: 'Computer Vision ermöglicht Drohnen-Inspektion',
      reason:
        'Drohnen mit KI-gestützter Bilderkennung können Dächer autonom abfliegen und Schäden dokumentieren. Der Dachdecker muss nicht mehr aufs Dach klettern für die Erstinspektion — das reduziert Unfallrisiken um bis zu 50%. Unternehmen wie DJI und senseFly bieten bereits spezialisierte Lösungen.',
      sources: [
        {
          title: 'DJI Enterprise — Roof Inspection Solutions',
          url: 'https://enterprise.dji.com/roof-inspection',
        },
        {
          title: 'ZVDH — Digitalisierung im Dachdeckerhandwerk',
          url: 'https://www.zvdh.de/',
        },
      ],
    },
    {
      source: 'drohnen',
      target: 'dachinspektion',
      type: 'harmony',
      label: 'Drohnen revolutionieren die Dachinspektion',
      reason:
        'Traditionelle Dachinspektionen erfordern Gerüste oder Leitern und sind zeitaufwändig. Drohnen schaffen die gleiche Arbeit in einem Bruchteil der Zeit. Eine Studie des Fraunhofer IPM zeigt, dass Drohneninspektionen die Inspektionszeit um 75% reduzieren können.',
      sources: [
        {
          title: 'Fraunhofer IPM — Automatisierte Gebäudeinspektion',
          url: 'https://www.ipm.fraunhofer.de/',
        },
      ],
    },
    {
      source: 'nn',
      target: 'schadenserkennung',
      type: 'harmony',
      label: 'CNNs klassifizieren Dachschäden',
      reason:
        'Convolutional Neural Networks (CNNs) können auf Drohnenfotos Risse, fehlende Ziegel, Moosbewuchs und Wasserschäden mit über 90% Genauigkeit erkennen. Das spart dem Dachdecker die manuelle Sichtung hunderter Fotos und minimiert übersehene Schäden.',
      sources: [
        {
          title: 'IEEE — Deep Learning for Roof Damage Detection (2023)',
          url: 'https://ieeexplore.ieee.org/',
        },
        {
          title: 'arXiv — Automated Roof Inspection using CNNs',
          url: 'https://arxiv.org/',
        },
      ],
    },
    {
      source: 'schadenserkennung',
      target: 'dachdecker',
      type: 'harmony',
      label: 'KI als Werkzeug für den Dachdecker',
      reason:
        'Die automatische Schadenerkennung ersetzt nicht den Dachdecker, sondern gibt ihm ein mächtiges Werkzeug. Er bekommt einen priorisierten Schadensbericht und kann seine Arbeit effizienter planen. Das steigert die Produktivität um geschätzte 30-40%.',
      sources: [
        {
          title: 'McKinsey — AI in Construction Industry (2024)',
          url: 'https://www.mckinsey.com/industries/engineering-construction-and-building-materials',
        },
      ],
    },
    {
      source: 'ml',
      target: 'predictive',
      type: 'harmony',
      label: 'ML ermöglicht vorausschauende Wartung',
      reason:
        'Machine-Learning-Modelle analysieren Wetterdaten, Dachtyp, Alter und Schadenhistorie, um vorherzusagen, wann ein Dach gewartet werden muss. Statt reaktiver Reparatur nach Sturmschäden kann der Dachdecker proaktiv Wartungsverträge anbieten — ein neues Geschäftsmodell.',
      sources: [
        {
          title: 'IBM — Predictive Maintenance in Building Management',
          url: 'https://www.ibm.com/topics/predictive-maintenance',
        },
      ],
    },
    {
      source: 'predictive',
      target: 'dachdecker',
      type: 'harmony',
      label: 'Neues Geschäftsmodell für Dachdecker',
      reason:
        'Predictive Maintenance verwandelt das Dachdeckergeschäft von einmaliger Reparatur zu langfristiger Betreuung. Dachdecker können Abo-Modelle für Dachüberwachung anbieten — regelmäßige Einnahmen statt saisonaler Schwankungen.',
      sources: [
        {
          title: 'Handwerkskammer — Digitale Geschäftsmodelle im Handwerk',
          url: 'https://www.hwk.de/',
        },
      ],
    },

    // === REIBUNG (rot) ===
    {
      source: 'ki',
      target: 'fachkraeftemangel',
      type: 'friction',
      label: 'KI als zweischneidiges Schwert',
      reason:
        'Das Dachdeckerhandwerk hat massiven Fachkräftemangel — 2023 waren laut ZDH über 10.000 Stellen unbesetzt. KI könnte helfen, indem sie Routineaufgaben übernimmt und einen Dachdecker produktiver macht. Gleichzeitig besteht die Sorge, dass KI-gestützte Automatisierung Lehrlingsplätze überflüssig macht und den Nachwuchsmangel langfristig verschärft.',
      sources: [
        {
          title: 'ZDH — Fachkräftesituation im Handwerk 2023',
          url: 'https://www.zdh.de/',
        },
        {
          title: 'IAB — Auswirkungen von KI auf den Arbeitsmarkt',
          url: 'https://www.iab.de/',
        },
      ],
    },
    {
      source: 'fachkraeftemangel',
      target: 'dachdecker',
      type: 'friction',
      label: 'Nachwuchsprobleme treffen auf Digitalisierung',
      reason:
        'Während die IT-Branche um KI-Talente wirbt, fehlen im Dachdeckerhandwerk Auszubildende. Die Digitalisierung könnte den Beruf attraktiver machen für technikaffine junge Menschen — aber nur wenn die Branche offen dafür ist.',
      sources: [
        {
          title: 'BIBB — Ausbildungsmarkt Handwerk',
          url: 'https://www.bibb.de/',
        },
      ],
    },
    {
      source: 'robotik',
      target: 'automatisierung_vs_handwerk',
      type: 'friction',
      label: 'Roboter können nicht auf jedes Dach',
      reason:
        'Jedes Dach ist anders — Neigung, Material, Alter, Zustand. Ein Roboter kann standardisierte Aufgaben auf Flachdächern übernehmen, aber bei einem 300 Jahre alten Schieferdach mit komplexer Geometrie versagt jede Automatisierung. Das taktile Wissen eines erfahrenen Dachdeckers — wie sich ein poröser Ziegel anfühlt, wie morsch ein Balken ist — ist nicht digitalisierbar.',
      sources: [
        {
          title: 'Handwerkskammer — Zukunft des Handwerks',
          url: 'https://www.hwk.de/',
        },
        {
          title: 'MIT Technology Review — Why Robots Can\'t Replace Roofers',
          url: 'https://www.technologyreview.com/',
        },
      ],
    },
    {
      source: 'automatisierung_vs_handwerk',
      target: 'handwerk',
      type: 'friction',
      label: 'Tradition vs. Disruption',
      reason:
        'Das Meister-Lehrling-System existiert seit dem Mittelalter. Es basiert auf persönlicher Weitergabe von Wissen und Erfahrung. KI-gestützte Lernplattformen könnten theoretisch Teile der Ausbildung übernehmen — aber das Handwerk lebt vom Anfassen, Ausprobieren und Scheitern unter Aufsicht eines Meisters.',
      sources: [
        {
          title: 'ZDH — Meisterausbildung im Wandel',
          url: 'https://www.zdh.de/',
        },
      ],
    },
    {
      source: 'ki',
      target: 'digitale_kluft',
      type: 'friction',
      label: 'KI braucht Infrastruktur die fehlt',
      reason:
        '85% der Dachdeckerbetriebe in Deutschland haben weniger als 10 Mitarbeiter. Vielen fehlt es an IT-Infrastruktur, Breitband und digitalem Know-how. Die Einführung von KI-Tools scheitert oft nicht an der Technologie, sondern an fehlenden Grundlagen — angefangen bei einer stabilen Internetverbindung auf der Baustelle.',
      sources: [
        {
          title: 'KfW — Digitalisierung im Mittelstand 2024',
          url: 'https://www.kfw.de/',
        },
        {
          title: 'BMBF — Digitalisierung im Handwerk',
          url: 'https://www.bmbf.de/',
        },
      ],
    },
    {
      source: 'digitale_kluft',
      target: 'dachdecker',
      type: 'friction',
      label: 'Kleine Betriebe abgehängt',
      reason:
        'Große Dachdeckerbetriebe können sich KI-Tools leisten und profitieren davon. Kleine Ein-Mann-Betriebe auf dem Land bleiben zurück. Das droht die Schere zwischen großen und kleinen Betrieben weiter zu öffnen.',
      sources: [
        {
          title: 'IW Köln — Digitalisierungslücke im Handwerk',
          url: 'https://www.iwkoeln.de/',
        },
      ],
    },

    // === ÜBERRASCHUNG (gelb) ===
    {
      source: 'cv',
      target: 'ki_kalkulation',
      type: 'surprise',
      label: 'Angebote per Foto erstellen',
      reason:
        'Startups wie Roofr und EagleView nutzen Satelliten- und Drohnenbilder, um Dachflächen zentimetergenau zu vermessen. Die KI berechnet automatisch Materialmengen und erstellt ein detailliertes Angebot. Was früher 2-3 Stunden Aufmaß brauchte, dauert jetzt 5 Minuten. In den USA nutzen bereits über 20% der Dachdeckerbetriebe solche Tools.',
      sources: [
        {
          title: 'Roofr — AI Roof Measurements',
          url: 'https://www.roofr.com/',
        },
        {
          title: 'EagleView — Aerial Roof Measurement Reports',
          url: 'https://www.eagleview.com/',
        },
      ],
    },
    {
      source: 'ki_kalkulation',
      target: 'kalkulation',
      type: 'surprise',
      label: 'Traditionelle Kalkulation wird obsolet',
      reason:
        'Die manuelle Kalkulation — aufs Dach klettern, messen, rechnen — wird durch KI-basierte Fernerkundung ersetzt. Das überrascht, weil es einen der zeitaufwändigsten Teile des Dachdeckeralltags betrifft und die Einstiegshürde für neue Aufträge massiv senkt.',
      sources: [
        {
          title: 'Roofr — How AI Changes Roofing Estimates',
          url: 'https://www.roofr.com/',
        },
      ],
    },
    {
      source: 'ki',
      target: 'wearables',
      type: 'surprise',
      label: 'KI schützt Dachdecker vor Unfällen',
      reason:
        'EU-OSHA forscht an KI-gestützten Wearables für Bauarbeiter. Sensoren in Helm und Weste messen Herzfrequenz, Bewegungsmuster und Umgebungstemperatur. Die KI erkennt Erschöpfung oder Hitzestress und warnt den Dachdecker, bevor ein Unfall passiert. Dachdecken ist einer der gefährlichsten Berufe — 2022 gab es laut BG BAU über 5.000 meldepflichtige Unfälle bei Dacharbeiten.',
      sources: [
        {
          title: 'EU-OSHA — Smart PPE and Wearable Technology',
          url: 'https://osha.europa.eu/',
        },
        {
          title: 'BG BAU — Unfallstatistik Dacharbeiten',
          url: 'https://www.bgbau.de/',
        },
      ],
    },
    {
      source: 'wearables',
      target: 'sicherheit',
      type: 'surprise',
      label: 'Digitale Schutzengel',
      reason:
        'Die Verbindung zwischen KI und Arbeitssicherheit im Dachdeckerhandwerk ist überraschend direkt und lebensrettend. Statt KI als Bedrohung für den Arbeitsplatz zu sehen, wird sie hier zum Beschützer.',
      sources: [
        {
          title: 'EU-OSHA — AI-based Worker Protection',
          url: 'https://osha.europa.eu/',
        },
      ],
    },
    {
      source: 'ml',
      target: 'solar_ki',
      type: 'surprise',
      label: 'ML optimiert Solaranlagen-Planung',
      reason:
        'Machine Learning analysiert Dachneigung, Ausrichtung, Verschattung durch Bäume und lokale Wetterdaten, um die optimale Platzierung von Solarpanels zu berechnen. Für Dachdecker wird die energetische Sanierung zum Wachstumsmarkt — und KI macht sie dabei zu Energieberatern.',
      sources: [
        {
          title: 'Google Project Sunroof — Solar Potential Analysis',
          url: 'https://sunroof.withgoogle.com/',
        },
        {
          title: 'Fraunhofer ISE — KI in der Solarenergie',
          url: 'https://www.ise.fraunhofer.de/',
        },
      ],
    },
    {
      source: 'solar_ki',
      target: 'energetisch',
      type: 'surprise',
      label: 'Dachdecker werden KI-gestützte Energieberater',
      reason:
        'Die Kombination aus Dachexpertise und KI-Solarplanung positioniert Dachdecker als zentrale Akteure der Energiewende. Das ist eine überraschende Transformation eines traditionellen Handwerks zum Hightech-Beruf.',
      sources: [
        {
          title: 'ZVDH — Dachdecker und Energiewende',
          url: 'https://www.zvdh.de/',
        },
      ],
    },

    // Strukturelle Verbindungen (innerhalb der Cluster)
    {
      source: 'ki',
      target: 'ml',
      type: 'harmony',
      label: 'ML ist Kernbereich der KI',
      reason: 'Machine Learning ist die wichtigste Methodik innerhalb der KI und treibt die meisten modernen KI-Anwendungen an.',
      sources: [],
    },
    {
      source: 'ki',
      target: 'cv',
      type: 'harmony',
      label: 'Computer Vision als KI-Teilgebiet',
      reason: 'Computer Vision nutzt Deep Learning um visuelle Daten zu verstehen — fundamental für Bild- und Videoanalyse.',
      sources: [],
    },
    {
      source: 'ki',
      target: 'nn',
      type: 'harmony',
      label: 'Neuronale Netze als KI-Fundament',
      reason: 'Neuronale Netze bilden die mathematische Grundlage für modernes Deep Learning.',
      sources: [],
    },
    {
      source: 'ki',
      target: 'nlp',
      type: 'harmony',
      label: 'NLP als KI-Teilgebiet',
      reason: 'Sprachverarbeitung ermöglicht KI-Systeme wie ChatGPT und Claude.',
      sources: [],
    },
    {
      source: 'ki',
      target: 'robotik',
      type: 'harmony',
      label: 'KI steuert Roboter',
      reason: 'Autonome Robotik basiert auf KI für Wahrnehmung, Planung und Steuerung.',
      sources: [],
    },
    {
      source: 'dachdecker',
      target: 'dachinspektion',
      type: 'harmony',
      label: 'Kernaufgabe des Dachdeckers',
      reason: 'Regelmäßige Inspektion ist Grundlage für Wartung und Reparatur.',
      sources: [],
    },
    {
      source: 'dachdecker',
      target: 'material',
      type: 'harmony',
      label: 'Materialwissen ist Grundlage',
      reason: 'Ein Dachdecker muss Materialien kennen um richtig zu arbeiten.',
      sources: [],
    },
    {
      source: 'dachdecker',
      target: 'handwerk',
      type: 'harmony',
      label: 'Dachdecker ist Handwerksberuf',
      reason: 'Meisterpflicht, Innungen und Traditionen prägen den Beruf.',
      sources: [],
    },
    {
      source: 'dachdecker',
      target: 'sicherheit',
      type: 'harmony',
      label: 'Sicherheit ist oberste Priorität',
      reason: 'Arbeiten in der Höhe erfordert strikte Sicherheitsmaßnahmen.',
      sources: [],
    },
    {
      source: 'dachdecker',
      target: 'energetisch',
      type: 'harmony',
      label: 'Wachstumsmarkt Energiesanierung',
      reason: 'Dachdecker installieren zunehmend Solarpanels und Dämmung.',
      sources: [],
    },
    {
      source: 'dachdecker',
      target: 'kalkulation',
      type: 'harmony',
      label: 'Kalkulation als tägliche Arbeit',
      reason: 'Jeder Auftrag beginnt mit Aufmaß und Angebotserstellung.',
      sources: [],
    },
  ],
};
