# **Product Requirements Document (PRD)**

## **PFM Market Comparison Tool**

| Document Details |  |
| :---- | :---- |
| **Project Name** | PFM Comparison Tool |
| **Status** | Draft |
| **Version** | 1.0 |
| **Date** | November 20, 2025 |

### **1\. Executive Summary**

The **PFM (Personal Finance Management) Comparison Tool** is an interactive React-based web application designed to help users evaluate and compare major personal finance apps. It addresses the "analysis paralysis" consumers face in a crowded market by visualizing features, privacy stances, and platform availability across 18 leading competitors.

The tool employs a unique "sandwich" UI layout (Apps Top \+ Features Middle) with multi-select filtering logic to provide instant, visual answers to questions like *"Which apps support crypto and are privacy-focused?"* or *"Does Monarch support manual entry?"*

### **2\. Problem Statement**

* **Market Fragmentation:** There are dozens of PFM apps (Monarch, Copilot, YNAB, etc.) with overlapping but distinct feature sets.  
* **Hidden Details:** Critical differentiators like "Apple FinanceKit support," "Sankey Diagrams," or "Local-only storage" are often buried in marketing copy.  
* **Analysis Paralysis:** Users struggle to cross-reference 15+ apps against their specific "must-have" features (e.g., crypto tracking \+ privacy focus).

### **3\. Target Audience**

* **Fintech Product Managers & Researchers:** Analyzing the competitive landscape (primary persona).  
* **Power Users:** Consumers looking for a specific combination of features (e.g., "Self-hosted" \+ "Mobile App").  
* **Privacy Advocates:** Users specifically filtering for "Local-first" or "Privacy Focused" solutions.

### **4\. Core Features & Functional Requirements**

#### **4.1 Interactive App Grid (Top)**

* **Display:** Render 18 PFM apps in a responsive grid layout.  
* **Components:** Each app card must show:  
  * App Icon (Letter/Symbol representation).  
  * App Name (Truncated if necessary for mobile).  
  * Brand Color background/border.  
* **Interaction:**  
  * **Click:** Selects a single app.  
  * **Action:**  
    * Highlights the selected app.  
    * Dims all other apps.  
    * Highlights *only* the features owned by that app in the Feature Grid.  
    * Clears any existing feature selections (Switching modes).

#### **4.2 Feature Categorization Grid (Middle)**

* **Organization:** Features must be grouped into 5 distinct logical categories:  
  * **Core:** Budgeting, syncing, reconciliation.  
  * **Platform:** Mobile, Web, Watch, Mac.  
  * **Privacy:** Local storage, self-host, privacy focus.  
  * **Business:** Invoicing, receipts, export.  
  * **Niche:** Crypto, Sankey, Forecasting.  
* **Display:** Compact rows to ensure all categories fit horizontally on desktop screens.  
* **Interaction:**  
  * **Click:** Toggles selection of a feature.  
  * **Multi-Select:** Users can select multiple features simultaneously (e.g., "Crypto" AND "Privacy").  
  * **Action:**  
    * Highlights selected feature buttons.  
    * **Filtering Logic (AND):** The App Grid updates to highlight *only* apps that possess **ALL** selected features. Apps missing even one selected feature are dimmed.  
    * Clears any existing single-app selection.

#### **4.3 Visual Feedback System**

* **Opacity States:**  
  * **Active/Match:** Opacity 1.0, full color, shadow, slight scale up.  
  * **Inactive/Non-Match:** Opacity 0.2 \- 0.5, grayscale or faded.  
* **Counters:** A dynamic text helper at the bottom (e.g., *"3 apps match your criteria"*).

### **5\. Data Requirements (The 18 Competitors)**

The tool relies on a static data structure containing the following confirmed competitors and their feature tags.

| App Key | Core Features | Platform | Niche/Special |
| :---- | :---- | :---- | :---- |
| **Monarch** | Bank Sync, Net Worth, Bills | Web, Mobile | Sankey, Forecasting, Advisor Access, Couple Share |
| **Copilot** | Bank Sync, Bills, Net Worth | Mac, Mobile, FinanceKit | AI Categorization, Crypto, Privacy Focus |
| **PocketMoney** | Manual Entry, Receipts, Invoicing | Mac, Mobile, Watch | Local Storage, Multi-Currency, Import/Export |
| **YNAB** | Zero-Based Budget, Goals | Web, Mobile | Reconciliation, Couple Share |
| **Rocket** | Bill Negotiation, Sub Cancellation | Web, Mobile | Credit Score, Net Worth |
| **Simplifi** | Spending Plan, Bills | Web, Mobile | Net Worth |
| **PocketGuard** | Debt Payoff Plan | Web, Mobile | Lifetime Pricing, Bill Tracking |
| **Goodbudget** | Envelope Method | Web, Mobile | Free Plan, Couple Share |
| **Empower** | Investing, Net Worth, Retirement | Web, Mobile | Advisor Access, Free Plan |
| **Honeydue** | Couple Share, Bills | Mobile | Free Plan |
| **EveryDollar** | Zero-Based Budget | Web, Mobile | Free Plan, Manual Entry |
| **Tiller** | Spreadsheet Sync | Web | Auto-Export, Custom Reports |
| **Lunch Money** | Multi-Currency, Crypto | Web | Privacy Focus, Import/Export |
| **Actual** | Zero-Based, Local First | Web | Self-Hostable, Privacy Focus |
| **Banktivity** | Envelope, Investing | Mac, Mobile | Forecasting |
| **MoneyWiz** | Crypto, Investing | Mac, Mobile | Manual Entry, Multi-Currency |
| **Buxfer** | Forecasting, Investing | Web | Free Plan |
| **Fudget** | Manual Entry, List-Based | Mobile | Free Plan, Local Storage |

### **6\. Technical Stack & Constraints**

* **Framework:** React (TypeScript).  
* **Styling:** Tailwind CSS (must use utility classes for responsiveness).  
* **Icons:** lucide-react library.  
* **Deployment:** Single-file component structure (.tsx) for easy portability into existing dashboards.  
* **Responsive Design:**  
  * **Mobile:** App grid flows to multiple rows; features stack vertically.  
  * **Desktop:** App grid is a single block; features align in a 5-column single row.

### **7\. User Interface Design Specifications**

* **Color Palette:** Neutral slate background (bg-slate-50) to let brand colors pop.  
* **Typography:** Sans-serif, compact text sizes (text-xs, text-\[10px\]) to maximize information density.  
* **Interactivity:** CSS transitions (transition-all duration-300) on hover and click states for a premium feel.

### **8\. Future Roadmap (Post-MVP)**

* **v1.1:** Add "Pricing" filter (Free vs. Paid vs. Lifetime).  
* **v1.2:** Add a "Compare 2 Apps" view (Side-by-side table).  
* **v2.0:** Integrate live API data for pricing updates.