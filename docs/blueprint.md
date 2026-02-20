# **App Name**: InsightSelf

## Core Features:

- Multi-Step Survey Flow: Guide users through a sequence of steps: Consent, TIPI/RSE Questionnaires, ChatGPT Link/Output, Demographics, and Results using a wizard-like interface.
- TIPI and RSE Questionnaires: Administer the TIPI (personality) and RSE (self-esteem) questionnaires.
- ChatGPT Integration: Provide a link to ChatGPT in a new window and a text box for users to paste the conversation output or URL.
- Progress Tracking: Display a ProgressTracker at the top of the screen indicating completed and current steps using lucide-react icons.
- Randomized Questionnaire Order: Shuffle the order of statements within each questionnaire section to minimize order bias.
- Data Storage: Store user responses as flat, top-level fields in a single document per participant in Firestore.

## Style Guidelines:

- Primary color: Light sky blue (#ADD8E6), representing clarity and openness.
- Background color: White (#FFFFFF) for a clean and professional look.
- Accent color: Dark blue (#00008B) for interactive elements and important information.
- Body and headline font: 'Inter' (sans-serif) for a modern and readable experience. Note: currently only Google Fonts are supported.
- Use lucide-react icons for visual cues and progress tracking.
- Use shadcn/ui components (Card, Button, Progress, RadioGroup, Select, Toast) to maintain a consistent and accessible design.
- Design a responsive and minimal layout optimized for mobile devices.