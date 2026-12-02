import heroImg from '../../assets/images/academy_editorial_studio_1796201032791.jpg';
import tokensImg from '../../assets/images/diagram_llm_tokens_1796188244500.jpg';
import agentsImg from '../../assets/images/diagram_ai_agents_automation_1796188244723.jpg';
import industriesImg from '../../assets/images/illustration_ai_industries_nepal_1796188244760.jpg';
import mediaImg from '../../assets/images/illustration_generative_media_1796188245055.jpg';
import localImg from '../../assets/images/illustration_local_ai_laptop_1796188246579.jpg';

export type AcademyVisualKey = 'hero' | 'tokens' | 'agents' | 'industries' | 'media' | 'local';

export const ACADEMY_VISUAL_ASSETS: Record<
  AcademyVisualKey,
  { src: string; captionEn: string; captionNe: string }
> = {
  hero: {
    src: heroImg,
    captionEn: 'AI for Every Generation: From students and artisans to seniors and enterprise leaders.',
    captionNe: 'हरेक पुस्ताको लागि AI: विद्यार्थी, व्यवसायी, उद्यमीदेखि ज्येष्ठ नागरिकसम्मको साझा सिकाइ।',
  },
  tokens: {
    src: tokensImg,
    captionEn: 'Inside an LLM: How words split into puzzle-piece tokens and connect via Transformer Attention.',
    captionNe: 'LLM भित्रको विज्ञान: शब्दहरू कसरी टोकनका टुक्रामा विभाजित भई Attention बाट जोडिन्छन्।',
  },
  agents: {
    src: agentsImg,
    captionEn: 'Agentic Automation Pipeline: Trigger inputs → AI reasoning gears → database & user actions.',
    captionNe: 'एजेन्टिक अटोमेसन पाइपलाइन: ट्रिगर सन्देश → एआई तर्क र औजार → डेटाबेस तथा स्वचालित कार्य।',
  },
  industries: {
    src: industriesImg,
    captionEn: 'Real-World AI Across Nepal: Construction blueprints, restaurant ordering & office workflows.',
    captionNe: 'नेपालका विभिन्न पेशामा AI: निर्माण इन्जिनियरिङ, रेस्टुरेन्ट व्यवस्थापन र कार्यालयीय कार्य।',
  },
  media: {
    src: mediaImg,
    captionEn: 'Story-to-Cinema Pipeline: Transforming written scripts into artwork, neural audio & video clips.',
    captionNe: 'कथा-देखि-भिडियो पाइपलाइन: लिखित कथालाई चित्र, आवाज र चलचित्र फ्रेममा रूपान्तरण।',
  },
  local: {
    src: localImg,
    captionEn: 'Offline Sovereign AI: Running encrypted open-weight models directly on your own laptop.',
    captionNe: 'अफलाइन सेल्फ-होस्टिङ: इन्टरनेट र बाहिरी क्लाउड बिना नै आफ्नै ल्यापटपमा सुरक्षित AI।',
  },
};
