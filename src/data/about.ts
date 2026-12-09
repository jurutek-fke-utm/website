import type { ClubGroup, Department } from "../types";

export const intro =
  "JURUTEK is the official student association for the Faculty of Electrical Engineering at UTM. Every FKE student is a member regardless of their department. We run technical workshops, industry talks, industry visits, hands-on sessions, bonding events and competitions.";

export const vision = "To cultivate competent and high calibre students.";

export const mission =
  "To train and strengthen the leadership, academic and personal qualities of FKE UTM students towards continuous excellence.";

export const pillars = [
  { title: "Technical Development", text: "Build practical engineering and digital skills." },
  { title: "Industry Exposure", text: "Connect students with industry professionals." },
  { title: "Academic Support", text: "Learn together and strengthen academic knowledge." },
  { title: "Career Development", text: "Prepare students for professional opportunities." },
];

export const advisor = { name: "To be confirmed", role: "Faculty Advisor" };

export const departments: Department[] = [
  {
    code: "COMM",
    name: "Communication Engineering",
    programmes: ["Master of Engineering in Wireless Communication and Network (MKET)"],
  },
  {
    code: "CMED",
    name: "Control and Mechatronics Engineering",
    programmes: ["Bachelor of Engineering (Electrical-Mechatronics), SEEM"],
  },
  {
    code: "ECE",
    name: "Electronic and Computer Engineering",
    programmes: ["Bachelor of Electronic Engineering with Honours, SEELH"],
  },
  {
    code: "POWER",
    name: "Electrical Power Engineering",
    programmes: ["Bachelor of Electrical Engineering with Honours, SEEEH"],
  },
  {
    code: "BME",
    name: "Biomedical Engineering and Health Sciences",
    programmes: ["Bachelor of Biomedical Engineering"],
  },
];

// Only clubs confirmed as part of FKE are listed. Other groups are to be confirmed with the committee.
export const clubGroups: ClubGroup[] = [
  {
    title: "Clubs under FKE",
    note: "The main association, plus the other clubs based in the faculty.",
    clubs: ["JURUTEK", "BIOMEHS", "EVOLT", "UTM IET"],
  },
  {
    title: "Technical and innovation clubs",
    note: "Technical and innovation clubs, competitions and the IEEE student branches.",
    clubs: [
      "IEEE PES UTM",
      "IEEE UTM Student Branch",
      "Jazari Innovation Club",
      "UTM Drone Club",
      "BIONIC",
      "AIROST",
      "UTM Robocon",
    ],
  },
];

// JURUTEK is the main association; the other FKE clubs stand alongside it rather than under it.
export const clubRule =
  "JURUTEK is the main student association under the Faculty of Electrical Engineering. Alongside JURUTEK, the faculty is home to academic, technical and innovation clubs, so there is a place for every interest.";

export const pdti = [
  "PDTI (Premier Digital Tech Institution) is an initiative by MDEC, the Malaysia Digital Economy Corporation. It was launched in 2017 with the Ministry of Higher Education.",
  "It aims to narrow the gap between industry demand and local digital talent.",
];
