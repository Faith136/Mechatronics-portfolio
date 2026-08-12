import { Project } from "../types/project";

export const projects: Project[] = [
  {
    slug: "stm32-onewire-driver",
    title: "STM32 OneWire Driver (DS18B20)",
    description:
      "A custom OneWire driver developed from scratch using Embedded C for interfacing with the DS18B20 temperature sensor.",
    coverImage: "/images/projects/image.png",

    year: "2025",
    role: "Embedded Systems Engineer",
    category: "Embedded Systems / Firmware",

    overview:
      "Developed a OneWire driver from scratch using Embedded C for communication with the DS18B20 temperature sensor.",

    challenge:
      "The project required implementing the OneWire communication protocol at the firmware level and ensuring reliable communication with the DS18B20 temperature sensor.",

    designProcess:
      "The driver was developed from scratch using Embedded C. The implementation included the required OneWire communication and ROM commands followed by temperature conversion.",

    implementation:
      "Implemented OneWire ROM commands and temperature conversion functionality using Embedded C on an STM32 platform.",

    testing:
      "Validated the timing of the OneWire communication using an oscilloscope.",

    results:
      "Successfully developed and validated a custom OneWire driver for the DS18B20 temperature sensor.",

    tools: [
      "Embedded C",
      "STM32",
      "DS18B20",
      "OneWire",
      "Oscilloscope",
    ],

    images: [
      "/images/projects/image.png",
    ],
  },

  {
    slug: "stm32-freertos-project",
    title: "STM32 FreeRTOS Project",
    description:
      "A multitasking firmware application developed using FreeRTOS with task scheduling, synchronization, and modular architecture.",
    coverImage: "/images/projects/image.png",

    year: "2025",
    role: "Embedded Systems Engineer",
    category: "Embedded Systems / Real-Time Systems",

    overview:
      "Built a multitasking firmware application using FreeRTOS to demonstrate real-time task management and modular embedded software architecture.",

    challenge:
      "The project focused on implementing a reliable multitasking firmware architecture capable of managing multiple tasks while maintaining synchronization between them.",

    designProcess:
      "The firmware was structured around FreeRTOS tasks and synchronization mechanisms, with a modular architecture used to organize the application.",

    implementation:
      "Implemented task scheduling, synchronization, and a modular firmware architecture using FreeRTOS.",

    testing:
      "Tested the firmware application to verify task execution, scheduling, and synchronization between system components.",

    results:
      "Built a functional multitasking firmware application demonstrating the use of FreeRTOS for real-time embedded systems.",

    tools: [
      "Embedded C",
      "STM32",
      "FreeRTOS",
      "STM32CubeIDE",
    ],

    images: [
      "/images/projects/image.png",
    ],
  },

  {
    slug: "intelligent-battery-optimization-system",
    title: "Intelligent Battery Optimization System",
    description:
      "An embedded battery monitoring platform integrating voltage, current, and temperature sensing.",
    coverImage: "/images/projects/image.png",

    year: "2025",
    role: "Embedded Systems Engineer",
    category: "Embedded Systems / Energy Management",

    overview:
      "Designed an intelligent embedded battery monitoring platform for monitoring key battery parameters.",

    challenge:
      "The system required integration of multiple sensing parameters to provide information about battery operating conditions.",

    designProcess:
      "The system was designed around the integration of voltage, current, and temperature sensing within an embedded monitoring platform.",

    implementation:
      "Integrated voltage, current, and temperature sensing into an embedded battery monitoring system.",

    testing:
      "The monitoring platform was evaluated using the integrated voltage, current, and temperature measurements.",

    results:
      "Developed an embedded battery monitoring platform capable of integrating voltage, current, and temperature sensing.",

    tools: [
      "Embedded C",
      "STM32",
      "Sensors",
      "Battery Monitoring",
    ],

    images: [
      "/images/projects/image.png",
    ],
  },

  {
    slug: "automatic-changeover-system",
    title: "Automatic Changeover System",
    description:
      "An embedded automatic power transfer system with GSM communication, sensors, and actuator control.",
    coverImage: "/images/projects/image.png",

    year: "2023",
    role: "Embedded Systems Engineer",
    category: "Embedded Systems / Industrial IoT",

    overview:
      "Designed an embedded automatic power transfer system incorporating GSM communication, sensors, and actuator control.",

    challenge:
      "The system required automatic power transfer while providing communication capabilities and integrating sensors and actuators for monitoring and control.",

    designProcess:
      "The system was designed by integrating an embedded controller with sensors, actuators, and GSM communication capabilities.",

    implementation:
      "Integrated sensors, microcontrollers, actuators, and GSM communication to enable automatic power transfer, monitoring, and remote communication.",

    testing:
      "The system was tested to evaluate automatic power transfer, sensor integration, actuator control, and GSM communication.",

    results:
      "Developed an embedded automatic power transfer system with GSM communication, sensor integration, and actuator control.",

    tools: [
      "Embedded C",
      "Microcontrollers",
      "GSM",
      "Sensors",
      "Actuators",
      "IoT",
    ],

    images: [
      "/images/projects/image.png",
    ],
  },
];