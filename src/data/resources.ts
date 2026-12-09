import type { ToolLink } from "../types";

export interface ScopedTool extends ToolLink {
  /** "Shared" for tools every department uses, otherwise the department code. */
  scope: string;
}

// Tools that more than one department uses. Verify each link and licence note before release.
export const sharedTools: ToolLink[] = [
  {
    title: "MATLAB and Simulink",
    description: "Modelling, simulation and signal processing, with toolboxes for communications, power, control and biomedical work.",
    href: "https://digital.utm.my/software/",
    licence: "UTM campus licence",
  },
  {
    title: "Microsoft 365 Education",
    description: "Word, Excel, PowerPoint and Teams for UTM students.",
    href: "https://digital.utm.my/software/",
    licence: "Free with a UTM email",
  },
  {
    title: "Python",
    description: "General-purpose language with NumPy, SciPy and Matplotlib for data and simulation work.",
    href: "https://www.python.org/",
    licence: "Free and open source",
  },
  {
    title: "Visual Studio Code",
    description: "Lightweight code editor with extensions for C, Python, VHDL and Verilog.",
    href: "https://code.visualstudio.com/",
    licence: "Free",
  },
  {
    title: "KiCad",
    description: "Open-source schematic capture and PCB layout.",
    href: "https://www.kicad.org/",
    licence: "Free and open source",
  },
  {
    title: "LTspice",
    description: "Fast, free SPICE circuit simulator and waveform viewer.",
    href: "https://www.analog.com/en/resources/design-tools-and-calculators/ltspice-simulator.html",
    licence: "Free",
  },
  {
    title: "Overleaf",
    description: "Online LaTeX editor for reports, theses and papers.",
    href: "https://www.overleaf.com/",
    licence: "Free tier available",
  },
  {
    title: "Autodesk Fusion",
    description: "CAD, CAM and simulation for mechanical and mechatronic designs.",
    href: "https://www.autodesk.com/education/",
    licence: "Free for students (Autodesk Education)",
  },
  {
    title: "GitHub Student Developer Pack",
    description: "Free developer tools and cloud credits from partner companies.",
    href: "https://education.github.com/pack",
    licence: "Free with a student email",
  },
];

// Tools grouped by the five departments listed in about.ts.
export const deptTools: Record<string, ToolLink[]> = {
  COMM: [
    {
      title: "GNU Radio",
      description: "Open-source framework for software-defined radio, with a graphical flowgraph editor.",
      href: "https://www.gnuradio.org/",
      licence: "Free and open source",
    },
    {
      title: "ADALM-PLUTO (Pluto SDR)",
      description: "Low-cost SDR for transmit and receive experiments, with software tools from Analog Devices.",
      href: "https://wiki.analog.com/university/tools/pluto",
      licence: "Free software, hardware sold separately",
    },
    {
      title: "RTL-SDR",
      description: "Low-cost receiver dongle for spectrum monitoring and radio experiments.",
      href: "https://www.rtl-sdr.com/",
      licence: "Free and open source",
    },
    {
      title: "Wireshark",
      description: "Network protocol analyser for inspecting packets and debugging links.",
      href: "https://www.wireshark.org/",
      licence: "Free and open source",
    },
    {
      title: "NS-3",
      description: "Discrete-event network simulator for wireless and internet protocol research.",
      href: "https://www.nsnam.org/",
      licence: "Free and open source",
    },
    {
      title: "Cisco Packet Tracer",
      description: "Network simulation for routing, switching and wireless labs.",
      href: "https://www.netacad.com/",
      licence: "Free with Cisco Networking Academy",
    },
    {
      title: "Keysight ADS",
      description: "RF and microwave circuit and system design suite.",
      href: "https://www.keysight.com/",
      licence: "Commercial, check university licence",
    },
    {
      title: "CST Studio Suite",
      description: "3D electromagnetic simulation for antennas, RF components and EMC.",
      href: "https://www.3ds.com/products/simulia/cst-studio-suite",
      licence: "Commercial, student edition",
    },
  ],
  CMED: [
    {
      title: "Simulink Support Package for Arduino",
      description: "Run Simulink models on Arduino boards for hands-on control labs.",
      href: "https://www.mathworks.com/hardware-support/arduino-simulink.html",
      licence: "Included with MATLAB campus licence",
    },
    {
      title: "Arduino IDE",
      description: "Open-source IDE for Arduino and compatible microcontroller boards.",
      href: "https://www.arduino.cc/en/software",
      licence: "Free and open source",
    },
    {
      title: "ROS 2",
      description: "Robot Operating System for messaging, sensors and robot control.",
      href: "https://docs.ros.org/",
      licence: "Free and open source",
    },
    {
      title: "Gazebo",
      description: "Physics simulator for testing robots before hardware is built.",
      href: "https://gazebosim.org/",
      licence: "Free and open source",
    },
    {
      title: "CoppeliaSim",
      description: "Robot simulator with scene, script and physics tools.",
      href: "https://www.coppeliarobotics.com/",
      licence: "Free educational licence",
    },
    {
      title: "CODESYS Development System",
      description: "IEC 61131-3 PLC programming environment for industrial control.",
      href: "https://www.codesys.com/",
      licence: "Free development system",
    },
    {
      title: "TIA Portal",
      description: "Siemens engineering software for PLC and HMI programming.",
      href: "https://www.siemens.com/global/en/products/automation/industry-software/automation-software/tia-portal.html",
      licence: "Commercial, education licence",
    },
    {
      title: "OpenModelica",
      description: "Open-source modelling and simulation for multi-domain systems.",
      href: "https://openmodelica.org/",
      licence: "Free and open source",
    },
    {
      title: "python-control",
      description: "Python library for control design, analysis and simulation.",
      href: "https://python-control.org/",
      licence: "Free and open source",
    },
  ],
  ECE: [
    {
      title: "Quartus Prime Lite",
      description: "Intel FPGA design suite for Verilog, VHDL, synthesis and programming.",
      href: "https://www.intel.com/content/www/us/en/products/details/fpga/development-tools/quartus-prime.html",
      licence: "Free edition",
    },
    {
      title: "AMD Vivado ML Standard",
      description: "FPGA synthesis, implementation and bitstream tools for AMD devices.",
      href: "https://www.amd.com/en/products/software/adaptive-socs-and-fpgas/vivado.html",
      licence: "Free edition",
    },
    {
      title: "STM32CubeIDE",
      description: "ST's free IDE for coding, building and debugging STM32 projects.",
      href: "https://www.st.com/en/development-tools/stm32cubeide.html",
      licence: "Free",
    },
    {
      title: "MPLAB X IDE",
      description: "Microchip IDE for PIC and AVR microcontrollers.",
      href: "https://www.microchip.com/en-us/tools-resources/develop/mplab-x-ide",
      licence: "Free",
    },
    {
      title: "ESP-IDF",
      description: "Espressif framework for ESP32 development.",
      href: "https://docs.espressif.com/projects/esp-idf/",
      licence: "Free and open source",
    },
    {
      title: "GHDL",
      description: "Open-source VHDL simulator.",
      href: "https://github.com/ghdl/ghdl",
      licence: "Free and open source",
    },
    {
      title: "Icarus Verilog",
      description: "Open-source Verilog simulator.",
      href: "https://steveicarus.github.io/iverilog/",
      licence: "Free and open source",
    },
    {
      title: "Verilator",
      description: "Fast open-source Verilog and SystemVerilog simulator.",
      href: "https://www.veripool.org/verilator/",
      licence: "Free and open source",
    },
    {
      title: "Logisim Evolution",
      description: "Open-source digital logic simulator for teaching.",
      href: "https://github.com/logisim-evolution/logisim-evolution",
      licence: "Free and open source",
    },
    {
      title: "Magic VLSI",
      description: "Open-source layout editor for custom integrated circuits.",
      href: "https://opencircuitdesign.com/magic/",
      licence: "Free and open source",
    },
    {
      title: "Synopsys University Program",
      description: "EDA tools and curriculum for IC design courses.",
      href: "https://www.synopsys.com/community/university-program.html",
      licence: "Commercial, university programme",
    },
    {
      title: "Cadence",
      description: "EDA tools for IC design, verification and layout.",
      href: "https://www.cadence.com/",
      licence: "Commercial, university programme",
    },
  ],
  POWER: [
    {
      title: "ETAP",
      description: "Power system analysis for load flow, short circuit, protection and transient studies.",
      href: "https://etap.com/",
      licence: "Commercial, university programme",
    },
    {
      title: "DIgSILENT PowerFactory",
      description: "Power system analysis and grid simulation software.",
      href: "https://www.digsilent.de/",
      licence: "Commercial, university licence",
    },
    {
      title: "PSCAD/EMTDC",
      description: "Time-domain transient simulation for power systems and power electronics.",
      href: "https://www.pscad.com/",
      licence: "Commercial, university licence",
    },
    {
      title: "PowerWorld Simulator",
      description: "Power flow and grid analysis with interactive one-line diagrams.",
      href: "https://www.powerworld.com/",
      licence: "Commercial, student version available",
    },
    {
      title: "PSIM",
      description: "Simulation for power electronics and motor drives.",
      href: "https://powersimtech.com/",
      licence: "Commercial, student version available",
    },
    {
      title: "OpenDSS",
      description: "Open-source distribution system simulator from EPRI.",
      href: "https://www.epri.com/pages/sa/opendss",
      licence: "Free and open source",
    },
    {
      title: "pandapower",
      description: "Open-source Python library for power system modelling and analysis.",
      href: "https://www.pandapower.org/",
      licence: "Free and open source",
    },
    {
      title: "GridLAB-D",
      description: "Open-source simulation for smart grids and distribution systems.",
      href: "https://www.gridlabd.org/",
      licence: "Free and open source",
    },
  ],
  BME: [
    {
      title: "EEGLAB",
      description: "MATLAB toolbox for EEG processing, ICA and visualisation.",
      href: "https://sccn.ucsd.edu/eeglab/",
      licence: "Free and open source",
    },
    {
      title: "WFDB Python",
      description: "Read, write and process physiological signal records such as ECG.",
      href: "https://wfdb.readthedocs.io/",
      licence: "Free and open source",
    },
    {
      title: "PhysioNet",
      description: "Open physiological databases, including ECG and EEG recordings.",
      href: "https://physionet.org/",
      licence: "Free to access",
    },
    {
      title: "3D Slicer",
      description: "Open-source platform for medical image visualisation and analysis.",
      href: "https://www.slicer.org/",
      licence: "Free and open source",
    },
    {
      title: "Fiji (ImageJ)",
      description: "Image analysis for microscopy and biomedical images.",
      href: "https://fiji.sc/",
      licence: "Free and open source",
    },
    {
      title: "OpenSim",
      description: "Musculoskeletal modelling and motion simulation.",
      href: "https://opensim.stanford.edu/",
      licence: "Free and open source",
    },
    {
      title: "OpenBCI GUI",
      description: "Open-source interface for EEG, EMG and ECG acquisition hardware.",
      href: "https://openbci.com/",
      licence: "Free and open source",
    },
    {
      title: "LabVIEW",
      description: "Graphical programming for data acquisition and instrument control.",
      href: "https://www.ni.com/",
      licence: "Community edition for non-commercial use",
    },
    {
      title: "ANSYS Student",
      description: "FEA and CFD for stress, heat and fluid studies.",
      href: "https://www.ansys.com/academic/students",
      licence: "Free student edition",
    },
    {
      title: "COMSOL Multiphysics",
      description: "Multiphysics simulation for biomedical devices and sensors.",
      href: "https://www.comsol.com/",
      licence: "Commercial, student licence",
    },
  ],
};

// Tabs for the resources page. "ALL" shows every tool.
export const deptTabs = ["ALL", "COMM", "CMED", "ECE", "POWER", "BME"];

// Visible labels for the tabs and tool tags. The codes stay internal and are not shown.
export const deptLabels: Record<string, string> = {
  ALL: "All",
  COMM: "Communication",
  CMED: "Control and mechatronics",
  ECE: "Electronic and computer",
  POWER: "Power",
  BME: "Biomedical",
  Shared: "Shared",
};

// Shared tools come first, then the department's own tools. "ALL" lists everything once.
export function toolsFor(code: string): ScopedTool[] {
  const shared: ScopedTool[] = sharedTools.map((t) => ({ ...t, scope: "Shared" }));
  if (code === "ALL") {
    const all: ScopedTool[] = [...shared];
    for (const [dept, list] of Object.entries(deptTools)) {
      all.push(...list.map((t) => ({ ...t, scope: dept })));
    }
    const seen = new Set<string>();
    return all.filter((t) => {
      const key = `${t.title}|${t.href}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }
  return [...shared, ...(deptTools[code] ?? []).map((t) => ({ ...t, scope: code }))];
}

export function allTools(): ScopedTool[] {
  return toolsFor("ALL");
}
