# SerbaTech Chatbot - Smart Assistant for Retail

![SerbaTech Banner](https://via.placeholder.com/1200x300?text=SerbaTech+Chatbot)

## 📋 Project Overview

**SerbaTech Chatbot** is a modern, voice-enabled intelligent assistant designed to streamline retail operations. It allows users to check stock availability, place orders, and get product recommendations through a natural conversational interface.

Built with **React Native (Expo)**, the application provides a smooth mobile experience and integrates with powerful microservices to handle business logic and data management.

### ✨ Key Features
- **Voice-to-Text Integration**: Speak naturally to the assistant using advanced voice recognition.
- **Real-time Stock Checking**: Instant availability updates for products like books, laptops, and stationery.
- **Smart Order Processing**: Seamlessly handle multi-item orders in a single conversation flow.
- **Interactive UI**: Polished interface with animated transitions and visual feedback.

---

## 🏗️ Architecture

The project follows a **Microservices Architecture** to ensure scalability and maintainability.

```mermaid
graph TD
    User["User Mobile App"] -->|HTTPS / REST| Gateway["Chatbot Service (Gateway)"]
    Gateway -->|Query Stock| MCPA["MCP A - Service Query"]
    Gateway -->|Create Order| MCPB["MCP B - Service Modify"]
    
    subgraph Frontend
    User
    end
    
    subgraph Backend Services
    Gateway
    MCPA
    MCPB
    end
```

- **Frontend**: Expo/React Native mobile application.
- **Chatbot Service**: The main orchestration layer handling NLU and conversation flow.
- **MCP A**: Microservice dedicated to reading data (e.g., product search, stock queries).
- **MCP B**: Microservice dedicated to writing data (e.g., placing orders, updating inventory).

---

## 🛠️ Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher recommended)
- **npm** or **yarn**
- **Expo Go** app on your mobile device (Android/iOS)

---

## 🚀 Installation & Setup

To run the full ecosystem, you need to set up the frontend and all three backend services.

### 1. Backend Services Setup

Clone and set up the following repositories in separate terminal windows:

#### **A. Chatbot Service (Gateway)**
Core service for handling chat logic.
```bash
git clone https://github.com/Randishpt/chatbot-service.git
cd chatbot-service
npm install
# Configure .env based on the repository's example
npm start
```

#### **B. MCP A (Query Service)**
Service for data retrieval.
```bash
git clone https://github.com/Randishpt/mcp-a.git
cd mcp-a
npm install
npm start
```

#### **C. MCP B (Modify Service)**
Service for transactions and updates.
```bash
git clone https://github.com/Randishpt/mcp-b.git
cd mcp-b
npm install
npm start
```

### 2. Frontend Setup

Clone this repository and install dependencies:

```bash
# Clone the frontend
git clone https://github.com/Randishpt/chatbot-frontend.git
cd chatbot-frontend

# Install dependencies
npm install
```

---

## ⚙️ Configuration

Create a `.env` file in the root of the `chatbot-frontend` directory to configure the connection to your backend.

**File:** `.env`
```env
# URL of your running Chatbot Service (Gateway)
# Ensure this IP is accessible from your mobile device
EXPO_PUBLIC_API_URL=http://<YOUR_PC_IP_ADDRESS>:3003
```
> **Note**: Replace `<YOUR_PC_IP_ADDRESS>` with your machine's local IP address (e.g., `192.168.1.10`) to allow the Expo app on your phone to connect to the computer's localhost.

---

## 📱 Running the Application

1. **Start the Development Server**:
   ```bash
   npx expo start
   ```

2. **Open on Mobile**:
   - Open **Expo Go** on your phone.
   - Scan the QR code displayed in the terminal.

3. **Troubleshooting**:
   - If the app cannot connect to the backend, verify that your phone and computer are on the same Wi-Fi network.
   - Check firewall settings to allow traffic on port `3003` (or your configured backend port).

---

## 🤝 Contributing

Contributions are welcome! Please fork the repository and submit a pull request for any enhancements or bug fixes.

---

© 2025 SerbaTech. All rights reserved.
