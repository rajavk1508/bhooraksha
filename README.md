# 🌳 Bhooraksha: Tribal Forest Rights Mapping System

**Bhooraksha** (Land Protection) is a professional web-based GIS platform designed to empower forest-dwelling tribal communities by digitizing land claims and protecting their legal rights under the Forest Rights Act (2006).

[![GitHub license](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/rajavk1508/bhooraksha/blob/main/LICENSE)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2.0-brightgreen.svg)](https://spring.io/projects/spring-boot)
[![Leaflet JS](https://img.shields.io/badge/Leaflet-1.9.4-orange.svg)](https://leafletjs.com/)

---

## 🌟 Key Features

### 📍 Precision GIS Land Marking
- **Interactive Drawing**: Mark land boundaries using advanced polygon tools with real-time area calculation (Acres).
- **Undo/Edit Support**: Flexible drawing with undo vertex capabilities and the ability to "re-point" existing boundaries.
- **Google Maps Integration**: High-resolution satellite imagery with custom Google-style search and location tracking.

### 🗣️ Multilingual & Accessible
- **Full Localization**: Support for **English**, **Hindi**, and **Telugu**.
- **Voice-Enabled Chatbot**: An AI assistant with voice recognition to help users navigate legal rights and portal features.

### 📂 Secure Document Management
- **Verification Workflow**: Upload legal documents (Voter ID, Certificates) for administrative approval.
- **Admin Panel**: Dedicated dashboard for authorities to review, approve, or reject land claims and documents.

### 📱 Responsive & Modern UI
- **Mobile First**: Fully optimized for smartphones with a toggleable sidebar and adaptive map layouts.
- **Premium Aesthetics**: Dark mode support, smooth animations, and a glassmorphism-inspired design.

---

## 🚀 Tech Stack

- **Backend**: Spring Boot 3, Java 17, Spring Security
- **Frontend**: Vanilla JavaScript (ES6+), HTML5, CSS3 (Modern Flexbox/Grid)
- **Mapping**: Leaflet.js, Leaflet.Draw, Google Maps API (Tiles)
- **Database**: H2 In-Memory (Dev) / MySQL (Prod)
- **Icons & Fonts**: FontAwesome 6, Google Fonts (Outfit)

---

## 🛠️ Local Setup & Installation

### Prerequisites
- Java 17 or higher
- Maven 3.6+

### Steps
1. **Clone the repository**:
   ```bash
   git clone https://github.com/rajavk1508/bhooraksha.git
   ```
2. **Navigate to the project directory**:
   ```bash
   cd bhooraksha
   ```
3. **Run the application**:
   ```bash
   ./mvnw spring-boot:run
   ```
4. **Access the portal**:
   Open your browser and go to `http://localhost:8080`

---

## 🤝 Contributing

Contributions are welcome! To contribute:
1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.

---

**Bhooraksha** — *Protecting Land, Empowering Communities.*
