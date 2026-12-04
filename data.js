/**
 * Central Portfolio Data Configuration for Dr. Vijayanand K S
 * -------------------------------------------------------------
 * Edit this file to update personal details, research areas,
 * publications, career timeline, or contact information.
 * No HTML or CSS changes are needed for content updates.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Dr. Vijayanand K S",
    shortName: "Vijayanand K S",
    monogram: "VK",
    title: "Professor & Head of Information Technology",
    institution: "Government Engineering College Idukki",
    location: "Painavu, Idukki, Kerala — 685603",
    headline: "Advancing cloud security, cryptography, and engineering education.",
    subheadline:
      "Professor and Head of the Department of Information Technology at Government Engineering College Idukki, with over two decades of academic leadership, university curriculum governance, and research in multi-cloud security, cryptography, and intelligent systems.",
    portrait: "./DSC_8535_copy.jpg",
    portraitAlt: "Portrait of Dr. Vijayanand K S, Professor and Head of Information Technology",
    email: "vijayanand.ks@gecidukki.ac.in",
    orcid: {
      id: "0000-0001-5002-5554",
      url: "https://orcid.org/0000-0001-5002-5554?lang=en"
    },
    highlights: [
      { value: "Ph.D.", label: "Security in Cloud Computing, Anna University" },
      { value: "20+ Yrs", label: "Teaching & Academic Leadership (since 2004)" },
      { value: "18", label: "Journal, Book & Conference Publications" }
    ]
  },

  about: {
    heading: "Academic Profile & Direction",
    paragraphs: [
      "I am a Professor in the Department of Information Technology at Government Engineering College Idukki, where I also serve as Head of Department. My academic career began in 2004 and spans teaching, postgraduate research supervision, and institutional leadership across TKM Institute of Technology, GEC Idukki, and GEC Barton Hill.",
      "My doctoral research at the College of Engineering, Guindy (Anna University, Chennai) focused on Security in Cloud Computing—specifically designing data-scrambling and multi-cloud architectures that protect sensitive workloads across hybrid environments.",
      "Beyond research, I actively contribute to engineering curriculum design and academic governance in Kerala, having served as Dean of PG Studies, Chairperson of the Board of Studies (Information Sciences) at APJ Abdul Kalam Technological University (KTU), and peer reviewer for IEEE Transactions on Cloud Computing."
    ]
  },

  researchPillars: [
    {
      index: "01",
      tag: "Doctoral & Core Research",
      title: "Multi-Cloud Data Security & Scrambling",
      problem:
        "Storing sensitive data in hybrid and public clouds exposes organizations to single-provider trust risks and unauthorized data reconstruction.",
      approach:
        "Designed N-cloud architectures combining data splitting, encryption, and novel scrambling schemes—including Elliptic Curve–inspired (ECiDS) and Sudoku-inspired (SiDS) data scrambling methods.",
      contribution:
        "Formulated the scrambling algorithms, multi-cloud distribution models, and security analysis published across international journals and IEEE conferences.",
      references: "JISE (2017) · AJIT (2016) · IJAER (2015) · IEEE ICoAC (2014)"
    },
    {
      index: "02",
      tag: "Cloud Systems",
      title: "Intelligent Job Migration & Task Scheduling",
      problem:
        "Dynamic workloads in hybrid and geo-distributed cloud data centers suffer from latency spikes and inefficient resource utilization.",
      approach:
        "Developed frameworks for on-demand job migration from private to public clouds and three-stage task scheduling methods leveraging historical execution data.",
      contribution:
        "Co-authored scheduling surveys, historical-data-driven models, and deep-learning-based context-aware QoS prediction for web services.",
      references: "LNNS Springer (2023) · IJRASET (2020, 2021) · JANAS (2015)"
    },
    {
      index: "03",
      tag: "Networking",
      title: "Energy-Aware Wireless Sensor Networks",
      problem:
        "Energy-constrained wireless sensor nodes experience rapid battery depletion during continuous routing and data gathering.",
      approach:
        "Investigated self-adjusting RF link mechanisms and compressive data gathering built upon an energy-aware AODV routing protocol.",
      contribution:
        "Designed and evaluated protocol enhancements for extending sensor network lifetime in resource-constrained deployments.",
      references: "ICRIT (2011) · NRIT (2010)"
    },
    {
      index: "04",
      tag: "Applied AI & Education",
      title: "Intelligent Systems for Learning & Well-Being",
      problem:
        "Educators need reliable, ethical methods to identify slow learners, detect psychological stress, and personalize academic support.",
      approach:
        "Explored predictive biometric integration, smart stress-detection architectures, and recommendation systems tailored for educational environments.",
      contribution:
        "Supervised and co-authored recent reviews, conference papers, and a 2025 IGI Global book chapter on AI in Education 5.0.",
      references: "IGI Global (2025) · iCRAISETM (2024) · ICATS (2024)"
    }
  ],

  publications: [
    // Journals & Book Chapters
    {
      type: "journal",
      year: "2025",
      title: "Predictive Model for Enhancing Learning Skill Through Biometric Integration: A Review",
      authors: "Surekha Yashodharan and Vijayanand K S",
      venue: "Impacts of AI on Students and Teachers in Education 5.0 (Book Chapter), IGI Global Scientific Publishing"
    },
    {
      type: "journal",
      year: "2023",
      title: "Context-Aware QoS Prediction for Web Services Using Deep Learning",
      authors: "AS Tasneem, AP Haripriya, KS Vijayanand",
      venue: "Intelligent Systems Design and Applications, Lecture Notes in Networks and Systems, vol. 717, pp. 547–555"
    },
    {
      type: "journal",
      year: "2021",
      title: "Task Scheduling in Cloud, based on Three stage method using Historical data",
      authors: "Gopika V and Vijayanand K S",
      venue: "International Journal for Research in Applied Science and Engineering Technology, vol. 9, issue 3"
    },
    {
      type: "journal",
      year: "2020",
      title: "Task Scheduling in Cloud Computing: A Survey",
      authors: "Gopika V and Vijayanand K S",
      venue: "International Journal for Research in Applied Science and Engineering Technology, vol. 8, no. 5"
    },
    {
      type: "journal",
      year: "2019",
      title: "A Semi-automated Analytical Methodology for Classification of Professionals for Big Data Job roles",
      authors: "Abhiraj P and Vijayanand K S",
      venue: "International Journal of Engineering Research and Technology, vol. 8, no. 7"
    },
    {
      type: "journal",
      year: "2017",
      title: "SiDS: Sudoku inspired Data Scrambling Method for Securing Data in Cloud using N-cloud Architecture",
      authors: "Vijayanand K S and T. Mala",
      venue: "Journal of Information Science and Engineering, vol. 33, no. 3, pp. 713–725"
    },
    {
      type: "journal",
      year: "2016",
      title: "ECiDS: Elliptic Curve inspired Data Scrambling Method for Securing Data in Hybrid Cloud Using N-cloud Architecture",
      authors: "Vijayanand K S and T. Mala",
      venue: "Asian Journal of Information Technology, 15(5): 928–932"
    },
    {
      type: "journal",
      year: "2015",
      title: "Securing data in Multicloud Hybrid model using data splitting and encryption",
      authors: "Vijayanand K S and T. Mala",
      venue: "International Journal of Applied Engineering Research, ISSN 0973-4562, vol. 10, no. 75"
    },
    {
      type: "journal",
      year: "2015",
      title: "A Framework for An Intelligent Job Migration in Hybrid Cloud Environment",
      authors: "Vijayanand K S and T. Mala",
      venue: "Journal of Advances in Natural and Applied Sciences, 9(6): 1–6"
    },

    // Conference Papers
    {
      type: "conference",
      year: "2024",
      title: "Unveiling Stress: Smart System for Detecting and Addressing Psychological Stress in Educational Environments",
      authors: "Surekha Yashodharan and Vijayanand K S",
      venue: "2nd International Conference on Recent Advances and Innovations in Science, Engineering, Technology and Management (iCRAISETM-2024), Solamalai College of Engineering, Madurai"
    },
    {
      type: "conference",
      year: "2024",
      title: "Recommendation System for Identifying Slow Learners: A Review",
      authors: "Surekha Yashodharan and Dr. Vijayanand K S",
      venue: "International Conference on Adaptive Technologies for Sustainable Growth (ICATS-2024), 9th Edition, Paavai Engineering College, Namakkal"
    },
    {
      type: "conference",
      year: "2018",
      title: "A Survey on VM migration and Scheduling Algorithms in Geo-Distributed Data Center Framework",
      authors: "Jishnu B, Moustafa Najm, and Vijayanand K S",
      venue: "National Conference on Recent Trends in Computing and Communication, Adi Shankara Institute of Engineering and Technology, Kalady, Kochi"
    },
    {
      type: "conference",
      year: "2018",
      title: "An emerging solution for the privacy concerns of data mining: PPDM",
      authors: "Neeraja A L and Vijayanand K S",
      venue: "National Conference on Recent Trends in Computing and Communication, Adi Shankara Institute of Engineering and Technology, Kalady, Kochi"
    },
    {
      type: "conference",
      year: "2014",
      title: "A Framework for Preserving Data Security in Hybrid Cloud Environment using Trusted Multiple Cloud Service Providers",
      authors: "Vijayanand K S and T. Mala",
      venue: "Sixth IEEE International Conference on Advanced Computing (ICoAC-2014), MIT, Chennai"
    },
    {
      type: "conference",
      year: "2013",
      title: "A framework for on-demand Job Migration from Private Cloud to Public Cloud",
      authors: "Anju M.R. and Vijayanand K S",
      venue: "NCET-2013, Government Engineering College Barton Hill, Thiruvananthapuram"
    },
    {
      type: "conference",
      year: "2013",
      title: "Document Retrieval System with Privacy Preservation in Cloud",
      authors: "Aiby A.K. and Vijayanand K S",
      venue: "NCET-2013, Government Engineering College Barton Hill, Thiruvananthapuram"
    },
    {
      type: "conference",
      year: "2011",
      title: "Compressive Data Gathering in Wireless Sensor Networks Using an Energy Aware AODV Protocol",
      authors: "Vijayanand K S and P. Yogesh",
      venue: "International Conference on Recent Innovations in Technology (ICRIT-2011), R.I.T., Govt. Engg. College, Kottayam, pp. 125–131"
    },
    {
      type: "conference",
      year: "2010",
      title: "Energy Aware AODV Protocol with self adjusting RF link, for energy constrained Wireless Sensor Networks",
      authors: "Vijayanand K S and P. Yogesh",
      venue: "National Conference on Recent Innovations in Technology (NRIT-2010), R.I.T., Govt. Engg. College, Kottayam, pp. 83–89"
    }
  ],

  expertise: {
    academicInterests: [
      "Operating Systems",
      "Software Engineering",
      "Cryptography",
      "Cloud Computing",
      "Expert Systems"
    ],
    peerReviewAndService: [
      {
        role: "Peer Reviewer",
        venue: "IEEE Transactions on Cloud Computing"
      },
      {
        role: "Paper Reviewer",
        venue: "IEEE International Conference on Recent Advances in Intelligent Computational Systems (RAICS), 2020"
      },
      {
        role: "Paper Reviewer",
        venue: "IEEE International Conference on Communication, Control and Information Sciences (ICCCI), 2021, GEC Idukki"
      },
      {
        role: "Organizing Committee Member & Chairperson, Technical Committee",
        venue: "Reboot Kerala Hackathon 2020, Higher Education Department, Govt. of Kerala"
      }
    ]
  },

  education: [
    {
      degree: "Ph.D.",
      field: "Security in Cloud Computing",
      institution: "College of Engineering, Guindy / Anna University, Chennai",
      year: "2018"
    },
    {
      degree: "M.Tech.",
      field: "Computer Science and Engineering (CSE)",
      institution: "College of Engineering, Guindy / Anna University, Chennai",
      year: "2010"
    },
    {
      degree: "B.Tech.",
      field: "Information Technology (IT)",
      institution: "School of Engineering, Cochin University of Science and Technology (CUSAT)",
      year: "2002"
    }
  ],

  employment: [
    {
      period: "Aug 2024 – Present",
      role: "Professor in IT",
      institution: "Government Engineering College Idukki"
    },
    {
      period: "Feb 2019 – Jul 2024",
      role: "Professor in IT",
      institution: "Government Engineering College Barton Hill"
    },
    {
      period: "Jun 2017 – Feb 2019",
      role: "Assistant Professor in IT",
      institution: "Government Engineering College Barton Hill"
    },
    {
      period: "Jul 2016 – Jun 2017",
      role: "Assistant Professor in IT",
      institution: "Government Engineering College Idukki"
    },
    {
      period: "Jun 2011 – Jul 2016",
      role: "Assistant Professor in IT",
      institution: "Government Engineering College Barton Hill"
    },
    {
      period: "Feb 2006 – May 2011",
      role: "Assistant Professor in IT",
      institution: "Government Engineering College Idukki"
    },
    {
      period: "Jan 2004 – Feb 2006",
      role: "Lecturer in IT",
      institution: "TKM Institute of Technology, Kollam"
    }
  ],

  leadership: [
    {
      period: "Aug 2024 – Present",
      title: "Head of Information Technology Department",
      org: "Government Engineering College Idukki"
    },
    {
      period: "Aug 2023 – Jul 2024",
      title: "Dean, PG Studies",
      org: "Government Engineering College Barton Hill"
    },
    {
      period: "Sep 2021 – Aug 2023",
      title: "Head of Information Technology Department",
      org: "Government Engineering College Barton Hill, Thiruvananthapuram"
    },
    {
      period: "2021 – 2023",
      title: "Chairperson & Member, Board of Studies (Information Sciences)",
      org: "APJ Abdul Kalam Technological University, Kerala (KTU)"
    },
    {
      period: "2019 Regulations",
      title: "Curriculum Committee Member (IT Department)",
      org: "APJ Abdul Kalam Technological University, Kerala (KTU)"
    },
    {
      period: "2019 – 2021",
      title: "KTU Coordinator",
      org: "Government Engineering College Barton Hill"
    },
    {
      period: "2010 – 2011",
      title: "Chairman, Examination & Curriculum Committee Member (IT)",
      org: "Mahatma Gandhi (MG) University"
    },
    {
      period: "2010 – 2011",
      title: "Head of Information Technology Department",
      org: "Government Engineering College Idukki"
    },
    {
      period: "2006 – 2008",
      title: "Assistant Warden, College Hostels",
      org: "Government Engineering College Idukki"
    },
    {
      period: "2004 – 2006",
      title: "Head of Information Technology Department",
      org: "TKM Institute of Technology, Kollam"
    }
  ]
};
