import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  Copy,
  Check,
  RotateCcw,
  Plus,
  Languages,
  ClipboardList,
  Activity,
  ChevronRight,
  Trash2,
  X,
  Stethoscope,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

// ============================================================================
// 1. DEFAULT CLINICAL SCALES DATABASE (ENGLISH + GUJARATI IN BRACKETS)
// ============================================================================
const DEFAULT_SCALES = [
  {
    id: 'phq9',
    code: 'PHQ-9',
    name: 'Patient Health Questionnaire-9',
    guName: 'દર્દી આરોગ્ય પ્રશ્નાવલી-૯ (ઉદાસીનતા)',
    category: 'Mood & Depression',
    guCategory: 'મૂડ અને ડિપ્રેશન',
    maxScore: 27,
    instruction: 'Over the last 2 weeks, how often have you been bothered by any of the following problems?',
    guInstruction: 'છેલ્લા ૨ અઠવાડિયામાં, નીચેની સમસ્યાઓથી તમને કેટલી વાર તકલીફ પડી છે?',
    items: [
      {
        q: 'Little interest or pleasure in doing things',
        gu: 'કામકાજમાં રસ કે આનંદ ઓછો લાગવો',
        options: [
          { label: 'Not at all', gu: 'બિલકુલ નહીં', score: 0 },
          { label: 'Several days', gu: 'થોડા દિવસો', score: 1 },
          { label: 'More than half the days', gu: 'અડધાથી વધુ દિવસો', score: 2 },
          { label: 'Nearly every day', gu: 'લગભગ દરરોજ', score: 3 },
        ],
      },
      {
        q: 'Feeling down, depressed, or hopeless',
        gu: 'મન ઉદાસ રહેવું, નિરાશ કે હતાશ લાગવું',
        options: [
          { label: 'Not at all', gu: 'બિલકુલ નહીં', score: 0 },
          { label: 'Several days', gu: 'થોડા દિવસો', score: 1 },
          { label: 'More than half the days', gu: 'અડધાથી વધુ દિવસો', score: 2 },
          { label: 'Nearly every day', gu: 'લગભગ દરરોજ', score: 3 },
        ],
      },
      {
        q: 'Trouble falling or staying asleep, or sleeping too much',
        gu: 'ઊંઘ ન આવવી, વારંવાર ઊંઘ ઉડી જવી કે ખૂબ વધારે ઊંઘ આવવી',
        options: [
          { label: 'Not at all', gu: 'બિલકુલ નહીં', score: 0 },
          { label: 'Several days', gu: 'થોડા દિવસો', score: 1 },
          { label: 'More than half the days', gu: 'અડધાથી વધુ દિવસો', score: 2 },
          { label: 'Nearly every day', gu: 'લગભગ દરરોજ', score: 3 },
        ],
      },
      {
        q: 'Feeling tired or having little energy',
        gu: 'થાક લાગવો અથવા શરીરમાં શક્તિ ઓછી લાગવી',
        options: [
          { label: 'Not at all', gu: 'બિલકુલ નહીં', score: 0 },
          { label: 'Several days', gu: 'થોડા દિવસો', score: 1 },
          { label: 'More than half the days', gu: 'અડધાથી વધુ દિવસો', score: 2 },
          { label: 'Nearly every day', gu: 'લગભગ દરરોજ', score: 3 },
        ],
      },
      {
        q: 'Poor appetite or overeating',
        gu: 'ભૂખ ઓછી લાગવી અથવા ખૂબ વધારે ખાવું',
        options: [
          { label: 'Not at all', gu: 'બિલકુલ નહીં', score: 0 },
          { label: 'Several days', gu: 'થોડા દિવસો', score: 1 },
          { label: 'More than half the days', gu: 'અડધાથી વધુ દિવસો', score: 2 },
          { label: 'Nearly every day', gu: 'લગભગ દરરોજ', score: 3 },
        ],
      },
      {
        q: 'Feeling bad about yourself — or that you are a failure',
        gu: 'પોતાના વિશે ખરાબ લાગવું અથવા નિષ્ફળ ગયા હોવાનો અહેસાસ થવો',
        options: [
          { label: 'Not at all', gu: 'બિલકુલ નહીં', score: 0 },
          { label: 'Several days', gu: 'થોડા દિવસો', score: 1 },
          { label: 'More than half the days', gu: 'અડધાથી વધુ દિવસો', score: 2 },
          { label: 'Nearly every day', gu: 'લગભગ દરરોજ', score: 3 },
        ],
      },
      {
        q: 'Trouble concentrating on things, such as reading or watching TV',
        gu: 'વાંચવામાં કે ટીવી જોવામાં ધ્યાન કેન્દ્રિત કરવામાં મુશ્કેલી પડવી',
        options: [
          { label: 'Not at all', gu: 'બિલકુલ નહીં', score: 0 },
          { label: 'Several days', gu: 'થોડા દિવસો', score: 1 },
          { label: 'More than half the days', gu: 'અડધાથી વધુ દિવસો', score: 2 },
          { label: 'Nearly every day', gu: 'લગભગ દરરોજ', score: 3 },
        ],
      },
      {
        q: 'Moving or speaking slowly, or being fidgety/restless',
        gu: 'ખૂબ ધીમે બોલવું/ચાલવું અથવા અતિશય બેચેની લાગવી',
        options: [
          { label: 'Not at all', gu: 'બિલકુલ નહીં', score: 0 },
          { label: 'Several days', gu: 'થોડા દિવસો', score: 1 },
          { label: 'More than half the days', gu: 'અડધાથી વધુ દિવસો', score: 2 },
          { label: 'Nearly every day', gu: 'લગભગ દરરોજ', score: 3 },
        ],
      },
      {
        q: 'Thoughts that you would be better off dead, or of hurting yourself',
        gu: 'મરી જવાના અથવા પોતાની જાતને નુકસાન પહોંચાડવાના વિચારો આવવા',
        options: [
          { label: 'Not at all', gu: 'બિલકુલ નહીં', score: 0 },
          { label: 'Several days', gu: 'થોડા દિવસો', score: 1 },
          { label: 'More than half the days', gu: 'અડધાથી વધુ દિવસો', score: 2 },
          { label: 'Nearly every day', gu: 'લગભગ દરરોજ', score: 3 },
        ],
      },
    ],
    interpretations: [
      { min: 0, max: 4, level: 'Minimal / None', gu: 'નહિવત / સામાન્ય', color: 'emerald', advice: 'No active pharmacotherapy indicated; monitor & psychoeducation.' },
      { min: 5, max: 9, level: 'Mild Depression', gu: 'હળવું ડિપ્રેશન', color: 'yellow', advice: 'Watchful waiting, supportive psychotherapy, follow-up in 2 weeks.' },
      { min: 10, max: 14, level: 'Moderate Depression', gu: 'મધ્યમ ડિપ્રેશન', color: 'amber', advice: 'Consider antidepressant therapy and/or structured psychotherapy (CBT).' },
      { min: 15, max: 19, level: 'Moderately Severe Depression', gu: 'મધ્યમથી ગંભીર ડિપ્રેશન', color: 'orange', advice: 'Active treatment with antidepressant + psychotherapy recommended.' },
      { min: 20, max: 27, level: 'Severe Depression', gu: 'ગંભીર ડિપ્રેશન', color: 'red', advice: 'Immediate pharmacotherapy; assess suicidal risk & need for inpatient care.' },
    ],
  },
  {
    id: 'gad7',
    code: 'GAD-7',
    name: 'Generalized Anxiety Disorder-7',
    guName: 'સામાન્ય ચિંતા વિકાર સ્કેલ-૭',
    category: 'Anxiety & OCD',
    guCategory: 'ચિંતા અને ઓસીડી',
    maxScore: 21,
    instruction: 'Over the last 2 weeks, how often have you been bothered by the following problems?',
    guInstruction: 'છેલ્લા ૨ અઠવાડિયામાં નીચેની ચિંતા સંબંધિત તકલીફો કેટલી વાર થઈ છે?',
    items: [
      {
        q: 'Feeling nervous, anxious, or on edge',
        gu: 'ગભરામણ થવી, ચિંતા થવી કે મન અશાંત રહેવું',
        options: [
          { label: 'Not at all', gu: 'બિલકુલ નહીં', score: 0 },
          { label: 'Several days', gu: 'થોડા દિવસો', score: 1 },
          { label: 'More than half the days', gu: 'અડધાથી વધુ દિવસો', score: 2 },
          { label: 'Nearly every day', gu: 'લગભગ દરરોજ', score: 3 },
        ],
      },
      {
        q: 'Not being able to stop or control worrying',
        gu: 'ચિંતા કરવાનું રોકી ન શકવું કે તેના પર કાબૂ ન રહેવો',
        options: [
          { label: 'Not at all', gu: 'બિલકુલ નહીં', score: 0 },
          { label: 'Several days', gu: 'થોડા દિવસો', score: 1 },
          { label: 'More than half the days', gu: 'અડધાથી વધુ દિવસો', score: 2 },
          { label: 'Nearly every day', gu: 'લગભગ દરરોજ', score: 3 },
        ],
      },
      {
        q: 'Worrying too much about different things',
        gu: 'જુદી જુદી બાબતો વિશે જરૂર કરતાં વધુ ચિંતા કરવી',
        options: [
          { label: 'Not at all', gu: 'બિલકુલ નહીં', score: 0 },
          { label: 'Several days', gu: 'થોડા દિવસો', score: 1 },
          { label: 'More than half the days', gu: 'અડધાથી વધુ દિવસો', score: 2 },
          { label: 'Nearly every day', gu: 'લગભગ દરરોજ', score: 3 },
        ],
      },
      {
        q: 'Trouble relaxing',
        gu: 'આરામ કરવામાં કે શાંત બેસવામાં મુશ્કેલી પડવી',
        options: [
          { label: 'Not at all', gu: 'બિલકુલ નહીં', score: 0 },
          { label: 'Several days', gu: 'થોડા દિવસો', score: 1 },
          { label: 'More than half the days', gu: 'અડધાથી વધુ દિવસો', score: 2 },
          { label: 'Nearly every day', gu: 'લગભગ દરરોજ', score: 3 },
        ],
      },
      {
        q: 'Being so restless that it is hard to sit still',
        gu: 'એટલી બધી બેચેની લાગવી કે એક જગ્યાએ શાંતિથી બેસી ન શકાય',
        options: [
          { label: 'Not at all', gu: 'બિલકુલ નહીં', score: 0 },
          { label: 'Several days', gu: 'થોડા દિવસો', score: 1 },
          { label: 'More than half the days', gu: 'અડધાથી વધુ દિવસો', score: 2 },
          { label: 'Nearly every day', gu: 'લગભગ દરરોજ', score: 3 },
        ],
      },
      {
        q: 'Becoming easily annoyed or irritable',
        gu: 'નાની વાતમાં જલ્દી ગુસ્સો આવવો કે ચીડિયાપણું થવું',
        options: [
          { label: 'Not at all', gu: 'બિલકુલ નહીં', score: 0 },
          { label: 'Several days', gu: 'થોડા દિવસો', score: 1 },
          { label: 'More than half the days', gu: 'અડધાથી વધુ દિવસો', score: 2 },
          { label: 'Nearly every day', gu: 'લગભગ દરરોજ', score: 3 },
        ],
      },
      {
        q: 'Feeling afraid, as if something awful might happen',
        gu: 'ડર લાગવો કે જાણે કંઈક ખરાબ કે અઘટિત બનવાનું છે',
        options: [
          { label: 'Not at all', gu: 'બિલકુલ નહીં', score: 0 },
          { label: 'Several days', gu: 'થોડા દિવસો', score: 1 },
          { label: 'More than half the days', gu: 'અડધાથી વધુ દિવસો', score: 2 },
          { label: 'Nearly every day', gu: 'લગભગ દરરોજ', score: 3 },
        ],
      },
    ],
    interpretations: [
      { min: 0, max: 4, level: 'Minimal Anxiety', gu: 'નહિવત ચિંતા', color: 'emerald', advice: 'Reassurance and relaxation techniques.' },
      { min: 5, max: 9, level: 'Mild Anxiety', gu: 'હળવી ચિંતા', color: 'yellow', advice: 'Psychoeducation, sleep hygiene, breathing exercises.' },
      { min: 10, max: 14, level: 'Moderate Anxiety', gu: 'મધ્યમ ચિંતા', color: 'amber', advice: 'Consider SSRI/SNRI and/or CBT.' },
      { min: 15, max: 21, level: 'Severe Anxiety', gu: 'ગંભીર ચિંતા', color: 'red', advice: 'Active pharmacotherapy + CBT; rule out medical/substance causes.' },
    ],
  },
  {
    id: 'ymrs',
    code: 'YMRS',
    name: 'Young Mania Rating Scale',
    guName: 'યંગ મેનિયા રેટિંગ સ્કેલ (તેજીનો તબક્કો)',
    category: 'Mood & Depression',
    guCategory: 'મૂડ અને ડિપ્રેશન',
    maxScore: 60,
    instruction: 'Rate patient based on clinical interview & ward/family observation over past 48 hours.',
    guInstruction: 'છેલ્લા ૪૮ કલાકના દર્દીના વર્તન અને ઇન્ટરવ્યૂના આધારે રેટિંગ આપો.',
    items: [
      {
        q: 'Elevated Mood',
        gu: 'અતિશય ખુશ કે ઉત્સાહિત મૂડ',
        options: [
          { label: 'Absent', gu: 'ગેરહાજર', score: 0 },
          { label: 'Mildly/possibly increased', gu: 'હળવો વધારો', score: 1 },
          { label: 'Definite subjective elevation; optimistic', gu: 'ચોક્કસ ઉત્સાહિત અને આશાવાદી', score: 2 },
          { label: 'Elevated, inappropriate to content; humorous', gu: 'અયોગ્ય રીતે અતિ-ઉત્સાહિત', score: 3 },
          { label: 'Euphoric; inappropriate laughter; singing', gu: 'અતિશય આનંદિત, અકારણ હસવું/ગાવું', score: 4 },
        ],
      },
      {
        q: 'Increased Motor Activity - Energy',
        gu: 'શારીરિક હલનચલન અને ઉર્જામાં વધારો',
        options: [
          { label: 'Absent', gu: 'સામાન્ય', score: 0 },
          { label: 'Subjectively increased', gu: 'અંદરથી વધુ સ્ફૂર્તિ લાગવી', score: 1 },
          { label: 'Animated; gestures increased', gu: 'હાવભાવ અને હલનચલન વધારે', score: 2 },
          { label: 'Excessive energy; hyperactive at times', gu: 'અતિશય ઉર્જા, વારંવાર ઊભા થઈ જવું', score: 3 },
          { label: 'Motor excitement; continuous hyperactivity', gu: 'સતત અતિશય ચંચળતા', score: 4 },
        ],
      },
      {
        q: 'Sexual Interest',
        gu: 'જાતીય રુચિમાં વધારો',
        options: [
          { label: 'Normal; not increased', gu: 'સામાન્ય', score: 0 },
          { label: 'Mildly or possibly increased', gu: 'હળવો વધારો', score: 1 },
          { label: 'Definite subjective increase', gu: 'ચોક્કસ વધારો', score: 2 },
          { label: 'Spontaneous sexual content; hypersexual', gu: 'જાતીય વાતો કરવી', score: 3 },
          { label: 'Overt sexual acts toward patients/staff', gu: 'અયોગ્ય જાતીય વર્તન', score: 4 },
        ],
      },
      {
        q: 'Sleep',
        gu: 'ઊંઘની જરૂરિયાતમાં ઘટાડો',
        options: [
          { label: 'Reports no decrease in sleep', gu: 'ઊંઘમાં કોઈ ઘટાડો નથી', score: 0 },
          { label: 'Sleeping less than normal by up to 1 hr', gu: 'સામાન્ય કરતાં ૧ કલાક ઓછી ઊંઘ', score: 1 },
          { label: 'Sleeping less than normal by > 1 hr', gu: '૧ કલાકથી વધુ ઓછી ઊંઘ', score: 2 },
          { label: 'Reports decreased need for sleep', gu: 'ઊંઘની જરૂર જ નથી તેવું કહેવું', score: 3 },
          { label: 'Denies need for sleep', gu: 'બિલકુલ ઊંઘતો નથી છતાં થાક નથી', score: 4 },
        ],
      },
      {
        q: 'Irritability (0-8 weighted)',
        gu: 'ચીડિયાપણું અને ગુસ્સો (ડબલ સ્કોર)',
        options: [
          { label: 'Absent', gu: 'ગેરહાજર', score: 0 },
          { label: 'Subjectively increased', gu: 'અંદરથી ચીડ ચડવી', score: 2 },
          { label: 'Irritable at times during interview', gu: 'વાતચીત દરમિયાન ક્યારેક ગુસ્સે થવું', score: 4 },
          { label: 'Frequently irritable; short, curt', gu: 'વારંવાર ગુસ્સે અને ઉદ્ધત થવું', score: 6 },
          { label: 'Hostile, uncooperative; interview impossible', gu: 'અતિશય આક્રમક અને અસહકારી', score: 8 },
        ],
      },
      {
        q: 'Speech - Rate and Amount (0-8 weighted)',
        gu: 'બોલવાની ઝડપ અને પ્રમાણ (ડબલ સ્કોર)',
        options: [
          { label: 'No increase', gu: 'સામાન્ય', score: 0 },
          { label: 'Feels talkative', gu: 'વધુ બોલવાની ઈચ્છા થવી', score: 2 },
          { label: 'Increased rate or amount at times', gu: 'ક્યારેક ઝડપથી અને વધુ બોલવું', score: 4 },
          { label: 'Push; consistently increased rate; difficult to interrupt', gu: 'સતત ઝડપી બોલવું, રોકવા મુશ્કેલ', score: 6 },
          { label: 'Pressured; uninterruptible, continuous speech', gu: 'અટક્યા વિના સતત બોલ્યા કરવું', score: 8 },
        ],
      },
      {
        q: 'Language - Thought Disorder',
        gu: 'વિચારોની ગતિ અને જોડાણ',
        options: [
          { label: 'Absent', gu: 'સામાન્ય', score: 0 },
          { label: 'Circumstantial; mild distractibility', gu: 'ફેરવી ફેરવીને વાત કરવી', score: 1 },
          { label: 'Distractible; loses goal of thought', gu: 'ધ્યાન ભટકી જવું, વિષય બદલવો', score: 2 },
          { label: 'Flight of ideas; tangentiality', gu: 'વિચારોની તીવ્ર દોડ (Flight of ideas)', score: 3 },
          { label: 'Incoherent; communication impossible', gu: 'અસંબદ્ધ વાણી, કંઈ સમજાય નહીં', score: 4 },
        ],
      },
      {
        q: 'Content (Grandiose / Delusions) (0-8 weighted)',
        gu: 'વિચારોનું વિષયવસ્તુ / મોટાઈના ભ્રમ (ડબલ સ્કોર)',
        options: [
          { label: 'Normal', gu: 'સામાન્ય', score: 0 },
          { label: 'Questionable plans, new interests', gu: 'નવી મોટી યોજનાઓ બનાવવી', score: 2 },
          { label: 'Special project(s); hyperreligious', gu: 'ખાસ પ્રોજેક્ટ કે અતિ-ધાર્મિક વાતો', score: 4 },
          { label: 'Grandiose or paranoid ideas; ideas of reference', gu: 'પોતે મહાન હોવાના કે શંકાના વિચારો', score: 6 },
          { label: 'Delusions; hallucinations', gu: 'દ્રઢ ભ્રમણાઓ (Delusions) કે અવાજો સંભળાવા', score: 8 },
        ],
      },
      {
        q: 'Disruptive - Aggressive Behavior (0-8 weighted)',
        gu: 'તોફાની અને આક્રમક વર્તન (ડબલ સ્કોર)',
        options: [
          { label: 'Absent, cooperative', gu: 'શાંત અને સહકારી', score: 0 },
          { label: 'Sarcastic; loud at times, guarded', gu: 'કટાક્ષ કરવો કે મોટેથી બોલવું', score: 2 },
          { label: 'Demanding; threats on ward', gu: 'માંગણીઓ કરવી, ધમકી આપવી', score: 4 },
          { label: 'Threatens interviewer; shouting', gu: 'ડોક્ટરને ધમકી આપવી, બૂમો પાડવી', score: 6 },
          { label: 'Assaultive; destructive', gu: 'મારામારી કે તોડફોડ કરવી', score: 8 },
        ],
      },
      {
        q: 'Appearance',
        gu: 'પહેરવેશ અને દેખાવ',
        options: [
          { label: 'Appropriate dress and grooming', gu: 'સામાન્ય અને યોગ્ય પહેરવેશ', score: 0 },
          { label: 'Minimally unkempt', gu: 'થોડો અવ્યવસ્થિત દેખાવ', score: 1 },
          { label: 'Poorly groomed; moderately disheveled; overdressed', gu: 'ભડકાઉ કે અવ્યવસ્થિત કપડાં', score: 2 },
          { label: 'Disheveled; partly clothed; garish makeup', gu: 'ખૂબ જ અસ્તવ્યસ્ત કે અયોગ્ય કપડાં', score: 3 },
          { label: 'Completely unkempt, decorated, bizarre garb', gu: 'વિચિત્ર શણગાર કે સાવ અસ્તવ્યસ્ત', score: 4 },
        ],
      },
      {
        q: 'Insight',
        gu: 'બીમારીની સમજ (Insight)',
        options: [
          { label: 'Present; admits illness; agrees with need for treatment', gu: 'બીમારી અને સારવારની જરૂર સમજે છે', score: 0 },
          { label: 'Possibly ill', gu: 'કદાચ બીમાર હોવાનું સ્વીકારે છે', score: 1 },
          { label: 'Admits behavior change, but denies illness', gu: 'વર્તન બદલાયું છે પણ બીમારી નથી માનતા', score: 2 },
          { label: 'Admits possible change, but denies illness', gu: 'બીમારીનો સ્પષ્ટ ઇનકાર કરે છે', score: 3 },
          { label: 'Denies any behavior change', gu: 'કોઈ જ ફેરફાર કે બીમારી માનવા તૈયાર નથી', score: 4 },
        ],
      },
    ],
    interpretations: [
      { min: 0, max: 12, level: 'Remission / Minimal', gu: 'સામાન્ય / કાબૂમાં', color: 'emerald', advice: 'Euthymic or sub-threshold manic symptoms.' },
      { min: 13, max: 19, level: 'Minimal / Hypomania', gu: 'હળવી તેજી (હાઇપોમેનિયા)', color: 'yellow', advice: 'Adjust mood stabilizer / antipsychotic; ensure sleep.' },
      { min: 20, max: 25, level: 'Moderate Mania', gu: 'મધ્યમ મેનિયા', color: 'amber', advice: 'Active antimanic therapy; close family supervision.' },
      { min: 26, max: 60, level: 'Severe Mania', gu: 'ગંભીર મેનિયા', color: 'red', advice: 'High risk of impulsivity/aggression; consider IPD admission.' },
    ],
  },
  {
    id: 'bprs',
    code: 'BPRS-18',
    name: 'Brief Psychiatric Rating Scale (18-Item)',
    guName: 'સંક્ષિપ્ત માનસિક રેટિંગ સ્કેલ (સાયકોસિસ)',
    category: 'Psychosis',
    guCategory: 'સાયકોસિસ / સ્કિઝોફ્રેનિયા',
    maxScore: 126,
    instruction: 'Rate each symptom from 1 (Not present) to 7 (Extremely severe).',
    guInstruction: 'દરેક લક્ષણને ૧ (ગેરહાજર) થી ૭ (અતિશય ગંભીર) સુધી રેટ કરો.',
    items: [
      { q: 'Somatic Concern', gu: 'શારીરિક બીમારીની અતિશય ચિંતા' },
      { q: 'Anxiety', gu: 'ચિંતા અને ગભરામણ' },
      { q: 'Emotional Withdrawal', gu: 'લાગણીઓથી અલિપ્ત રહેવું' },
      { q: 'Conceptual Disorganization', gu: 'વિચારોમાં અવ્યવસ્થા / અસંબદ્ધ બોલવું' },
      { q: 'Guilt Feelings', gu: 'અપરાધભાવ લાગવો' },
      { q: 'Tension', gu: 'શારીરિક અને માનસિક તણાવ / અકળામણ' },
      { q: 'Mannerisms and Posturing', gu: 'વિચિત્ર અંગચેષ્ટાઓ કે મુદ્રાઓ' },
      { q: 'Grandiosity', gu: 'પોતે મહાન હોવાનો ભ્રમ' },
      { q: 'Depressive Mood', gu: 'ઉદાસ મૂડ' },
      { q: 'Hostility', gu: 'દુશ્મનાવટ અને ગુસ્સાવાળું વલણ' },
      { q: 'Suspiciousness', gu: 'શંકાશીલતા (લોકો નુકસાન કરશે તેવો ભ્રમ)' },
      { q: 'Hallucinatory Behavior', gu: 'ભ્રામક અનુભવો (અવાજો સંભળાવા / દેખાવું)' },
      { q: 'Motor Retardation', gu: 'હલનચલન અને બોલવામાં અતિશય ધીમાપણું' },
      { q: 'Uncooperativeness', gu: 'અસહકારી વલણ' },
      { q: 'Unusual Thought Content', gu: 'અસામાન્ય કે વિચિત્ર ભ્રમણાઓ (Delusions)' },
      { q: 'Blunted Affect', gu: 'ચહેરા પર લાગણીઓનો અભાવ (સપાટ ભાવ)' },
      { q: 'Excitement', gu: 'અતિશય ઉત્તેજના અને ઉશ્કેરાટ' },
      { q: 'Disorientation', gu: 'સમય, સ્થળ કે વ્યક્તિની ઓળખ ભૂલી જવી' },
    ].map((item) => ({
      ...item,
      options: [
        { label: 'Not present', gu: 'ગેરહાજર', score: 1 },
        { label: 'Very mild', gu: 'ખૂબ હળવું', score: 2 },
        { label: 'Mild', gu: 'હળવું', score: 3 },
        { label: 'Moderate', gu: 'મધ્યમ', score: 4 },
        { label: 'Moderately severe', gu: 'મધ્યમ-ગંભીર', score: 5 },
        { label: 'Severe', gu: 'ગંભીર', score: 6 },
        { label: 'Extremely severe', gu: 'અતિશય ગંભીર', score: 7 },
      ],
    })),
    interpretations: [
      { min: 18, max: 30, level: 'Minimal / Normal', gu: 'નહિવત / સામાન્ય', color: 'emerald', advice: 'Minimal psychotic psychopathology.' },
      { min: 31, max: 40, level: 'Mildly Ill', gu: 'હળવી તીવ્રતા', color: 'yellow', advice: 'Mild symptoms; outpatient antipsychotic optimization.' },
      { min: 41, max: 52, level: 'Moderately Ill', gu: 'મધ્યમ તીવ્રતા', color: 'amber', advice: 'Moderate psychosis; ensure compliance & family supervision.' },
      { min: 53, max: 126, level: 'Markedly to Severely Ill', gu: 'ગંભીર સાયકોસિસ', color: 'red', advice: 'Severe psychopathology; strongly consider inpatient care.' },
    ],
  },
  {
    id: 'ciwa',
    code: 'CIWA-Ar',
    name: 'Clinical Institute Withdrawal Assessment - Alcohol',
    guName: 'દારૂ છોડ્યા પછીના લક્ષણોનો સ્કેલ (CIWA-Ar)',
    category: 'Substance Withdrawal',
    guCategory: 'વ્યસન અને વિડ્રોઅલ',
    maxScore: 67,
    instruction: 'Assess alcohol withdrawal severity hourly/4-hourly to guide benzodiazepine dosing.',
    guInstruction: 'દારૂ બંધ કર્યા પછી થતી તકલીફોની તીવ્રતા માપવા માટે.',
    items: [
      {
        q: 'Nausea and Vomiting',
        gu: 'ઉબકા અને ઉલટી થવી',
        options: [
          { label: 'No nausea/vomiting', gu: 'નથી', score: 0 },
          { label: 'Mild nausea, no vomiting', gu: 'હળવા ઉબકા', score: 1 },
          { label: 'Mild-moderate nausea', gu: 'મધ્યમ ઉબકા', score: 2 },
          { label: 'Moderate nausea', gu: 'વધુ ઉબકા', score: 3 },
          { label: 'Intermittent nausea with dry heaves', gu: 'ઉબકા સાથે ઉલટી જેવું થવું', score: 4 },
          { label: 'Frequent dry heaves', gu: 'વારંવાર ઉબકા', score: 5 },
          { label: 'Severe nausea/vomiting', gu: 'ખૂબ ઉલટીઓ', score: 6 },
          { label: 'Constant nausea, frequent dry heaves & vomiting', gu: 'સતત ઉબકા અને ઉલટી', score: 7 },
        ],
      },
      {
        q: 'Tremor (Arms extended, fingers spread)',
        gu: 'હાથમાં ધ્રુજારી (હાથ લંબાવીને તપાસવું)',
        options: [
          { label: 'No tremor', gu: 'ધ્રુજારી નથી', score: 0 },
          { label: 'Not visible, felt fingertip to fingertip', gu: 'દેખાતી નથી, સ્પર્શથી અનુભવાય', score: 1 },
          { label: 'Mild tremor', gu: 'હળવી ધ્રુજારી', score: 2 },
          { label: 'Mild-moderate tremor', gu: 'થોડી વધુ ધ્રુજારી', score: 3 },
          { label: 'Moderate tremor with arms extended', gu: 'હાથ લંબાવતા સ્પષ્ટ ધ્રુજારી', score: 4 },
          { label: 'Moderate-severe tremor', gu: 'વધુ ધ્રુજારી', score: 5 },
          { label: 'Severe tremor', gu: 'તીવ્ર ધ્રુજારી', score: 6 },
          { label: 'Severe tremor even with arms not extended', gu: 'હાથ નીચે હોય તોય સતત ધ્રુજારી', score: 7 },
        ],
      },
      {
        q: 'Paroxysmal Sweats',
        gu: 'અચાનક પરસેવો વળવો',
        options: [
          { label: 'No sweat visible', gu: 'પરસેવો નથી', score: 0 },
          { label: 'Barely perceptible sweating, palms moist', gu: 'હથેળીમાં હળવો ભેજ', score: 1 },
          { label: 'Mild sweating', gu: 'હળવો પરસેવો', score: 2 },
          { label: 'Moderate forehead moisture', gu: 'કપાળ પર પરસેવો', score: 3 },
          { label: 'Beads of sweat obvious on forehead', gu: 'કપાળ પર પરસેવાના ટીપાં દેખાય', score: 4 },
          { label: 'Heavy sweating', gu: 'વધારે પરસેવો', score: 5 },
          { label: 'Very heavy sweating', gu: 'ખૂબ પરસેવો', score: 6 },
          { label: 'Drenching sweats', gu: 'આખું શરીર પરસેવાથી રેબઝેબ', score: 7 },
        ],
      },
      {
        q: 'Anxiety',
        gu: 'ગભરામણ અને ચિંતા',
        options: [
          { label: 'No anxiety, at ease', gu: 'શાંત છે', score: 0 },
          { label: 'Mildly anxious', gu: 'હળવી ગભરામણ', score: 1 },
          { label: 'Mild-moderate anxiety', gu: 'થોડી ચિંતા', score: 2 },
          { label: 'Moderate anxiety', gu: 'મધ્યમ ગભરામણ', score: 3 },
          { label: 'Moderately anxious/guarded', gu: 'વધુ ગભરામણ', score: 4 },
          { label: 'Severe anxiety', gu: 'તીવ્ર ગભરામણ', score: 5 },
          { label: 'Very severe anxiety', gu: 'અતિશય ગભરામણ', score: 6 },
          { label: 'Acute panic states (delirium/schizophrenia-like)', gu: 'અત્યંત ગભરાટ / પેનિક', score: 7 },
        ],
      },
      {
        q: 'Agitation',
        gu: 'બેચેની અને અકળામણ',
        options: [
          { label: 'Normal activity', gu: 'સામાન્ય', score: 0 },
          { label: 'Somewhat more than normal activity', gu: 'સામાન્યથી થોડી વધુ હલચલ', score: 1 },
          { label: 'Mild restlessness', gu: 'હળવી બેચેની', score: 2 },
          { label: 'Moderate fidgetiness', gu: 'મધ્યમ બેચેની', score: 3 },
          { label: 'Moderately fidgety and restless', gu: 'વધુ બેચેની', score: 4 },
          { label: 'Restless', gu: 'ખૂબ બેચેની', score: 5 },
          { label: 'Severely restless', gu: 'તીવ્ર બેચેની', score: 6 },
          { label: 'Paces back and forth, constantly thrashes about', gu: 'સતત આમતેમ આંટા મારે / હાથપગ પછાડે', score: 7 },
        ],
      },
      {
        q: 'Tactile Disturbances (Itching, pins & needles, bugs)',
        gu: 'ચામડી પર કીડીઓ ચાલતી હોય કે ખંજવાળ આવતી હોય તેવો ભ્રમ',
        options: [
          { label: 'None', gu: 'નથી', score: 0 },
          { label: 'Very mild itching, pins & needles, burning', gu: 'ખૂબ હળવી ઝણઝણાટી', score: 1 },
          { label: 'Mild itching, pins & needles', gu: 'હળવી ખંજવાળ/ઝણઝણાટી', score: 2 },
          { label: 'Moderate itching, pins & needles', gu: 'મધ્યમ તકલીફ', score: 3 },
          { label: 'Moderately severe hallucinations', gu: 'સ્પર્શના ભ્રમ શરૂ થવા', score: 4 },
          { label: 'Severe hallucinations', gu: 'તીવ્ર સ્પર્શ ભ્રમ', score: 5 },
          { label: 'Extremely severe hallucinations', gu: 'અતિશય ભ્રમ', score: 6 },
          { label: 'Continuous hallucinations', gu: 'સતત ચામડી પર જીવડા ચાલવાનો ભ્રમ', score: 7 },
        ],
      },
      {
        q: 'Auditory Disturbances (Sounds harsh/frightening, voices)',
        gu: 'અવાજો તીખા લાગવા કે કાલ્પનિક અવાજો સંભળાવા',
        options: [
          { label: 'Not present', gu: 'નથી', score: 0 },
          { label: 'Very mild harshness or ability to frighten', gu: 'અવાજ થોડો તીખો લાગવો', score: 1 },
          { label: 'Mild harshness or ability to frighten', gu: 'અવાજથી હળવો ડર લાગવો', score: 2 },
          { label: 'Moderate harshness or ability to frighten', gu: 'અવાજથી વધુ ડર લાગવો', score: 3 },
          { label: 'Moderately severe hallucinations', gu: 'ક્યારેક કાલ્પનિક અવાજો સંભળાવા', score: 4 },
          { label: 'Severe hallucinations', gu: 'વારંવાર અવાજો સંભળાવા', score: 5 },
          { label: 'Extremely severe hallucinations', gu: 'ખૂબ તીવ્ર અવાજો સંભળાવા', score: 6 },
          { label: 'Continuous hallucinations', gu: 'સતત કાલ્પનિક અવાજો સંભળાવા', score: 7 },
        ],
      },
      {
        q: 'Visual Disturbances (Light sensitivity, seeing things)',
        gu: 'પ્રકાશ આંખમાં વાગવો કે કાલ્પનિક વસ્તુઓ દેખાવી',
        options: [
          { label: 'Not present', gu: 'નથી', score: 0 },
          { label: 'Very mild sensitivity', gu: 'પ્રકાશની હળવી સંવેદનશીલતા', score: 1 },
          { label: 'Mild sensitivity', gu: 'પ્રકાશ આંખમાં વાગવો', score: 2 },
          { label: 'Moderate sensitivity', gu: 'વધુ સંવેદનશીલતા', score: 3 },
          { label: 'Moderately severe hallucinations', gu: 'ક્યારેક કાલ્પનિક દ્રશ્યો દેખાવા', score: 4 },
          { label: 'Severe hallucinations', gu: 'વારંવાર વસ્તુઓ/પ્રાણીઓ દેખાવા', score: 5 },
          { label: 'Extremely severe hallucinations', gu: 'ખૂબ તીવ્ર દ્રશ્ય ભ્રમ', score: 6 },
          { label: 'Continuous hallucinations', gu: 'સતત કાલ્પનિક દ્રશ્યો દેખાવા', score: 7 },
        ],
      },
      {
        q: 'Headache / Fullness in Head',
        gu: 'માથાનો દુખાવો અથવા માથું ભારે લાગવું',
        options: [
          { label: 'Not present', gu: 'નથી', score: 0 },
          { label: 'Very mild', gu: 'ખૂબ હળવો', score: 1 },
          { label: 'Mild', gu: 'હળવો', score: 2 },
          { label: 'Moderate', gu: 'મધ્યમ', score: 3 },
          { label: 'Moderately severe', gu: 'મધ્યમ-તીવ્ર', score: 4 },
          { label: 'Severe', gu: 'તીવ્ર', score: 5 },
          { label: 'Very severe', gu: 'ખૂબ તીવ્ર', score: 6 },
          { label: 'Extremely severe', gu: 'અસહ્ય માથાનો દુખાવો', score: 7 },
        ],
      },
      {
        q: 'Orientation and Clouding of Sensorium',
        gu: 'ભાન અને સમય-સ્થળ-વ્યક્તિની સમજ',
        options: [
          { label: 'Oriented and can do serial additions', gu: 'સંપૂર્ણ ભાનમાં અને ગણતરી કરી શકે છે', score: 0 },
          { label: 'Cannot do serial additions or uncertain about date', gu: 'તારીખમાં ભૂલ કે ગણતરીમાં તકલીફ', score: 1 },
          { label: 'Disoriented for date by no more than 2 calendar days', gu: 'તારીખમાં ૧-૨ દિવસની ભૂલ', score: 2 },
          { label: 'Disoriented for date by more than 2 calendar days', gu: 'તારીખમાં ૨ દિવસથી વધુની ભૂલ', score: 3 },
          { label: 'Disoriented for place and/or person', gu: 'જગ્યા કે વ્યક્તિને ઓળખી ન શકવું (Delirium)', score: 4 },
        ],
      },
    ],
    interpretations: [
      { min: 0, max: 8, level: 'Absent / Minimal Withdrawal', gu: 'નહિવત વિડ્રોઅલ', color: 'emerald', advice: 'Usually does not require scheduled benzodiazepines; supportive care + Thiamine.' },
      { min: 9, max: 15, level: 'Moderate Withdrawal', gu: 'મધ્યમ વિડ્રોઅલ', color: 'amber', advice: 'Administer Lorazepam/Diazepam per protocol; monitor every 2-4 hrs.' },
      { min: 16, max: 67, level: 'Severe Withdrawal (DT Risk)', gu: 'ગંભીર વિડ્રોઅલ (ખતરો)', color: 'red', advice: 'High risk of Delirium Tremens / Seizures! Immediate IV/oral Benzodiazepine + Thiamine + ICU/IPD monitoring.' },
    ],
  },
  {
    id: 'cgi',
    code: 'CGI-S',
    name: 'Clinical Global Impression - Severity',
    guName: 'ક્લિનિકલ ગ્લોબલ ઇમ્પ્રેશન - તીવ્રતા',
    category: 'General / Cognition',
    guCategory: 'સામાન્ય / કોગ્નિશન',
    maxScore: 7,
    instruction: 'Considering your total clinical experience with this population, how mentally ill is the patient at this time?',
    guInstruction: 'તમારા ક્લિનિકલ અનુભવ મુજબ અત્યારે દર્દીની માનસિક બીમારી કેટલી ગંભીર છે?',
    items: [
      {
        q: 'Global Severity of Illness',
        gu: 'બીમારીની એકંદર તીવ્રતા',
        options: [
          { label: 'Normal, not at all ill', gu: 'સામાન્ય, બિલકુલ બીમાર નથી', score: 1 },
          { label: 'Borderline mentally ill', gu: 'બોર્ડરલાઇન / શંકાસ્પદ બીમારી', score: 2 },
          { label: 'Mildly ill', gu: 'હળવી બીમારી', score: 3 },
          { label: 'Moderately ill', gu: 'મધ્યમ બીમારી', score: 4 },
          { label: 'Markedly ill', gu: 'નોંધપાત્ર રીતે ગંભીર બીમારી', score: 5 },
          { label: 'Severely ill', gu: 'ગંભીર બીમારી', score: 6 },
          { label: 'Among the most extremely ill patients', gu: 'અત્યંત ગંભીર હાલત', score: 7 },
        ],
      },
    ],
    interpretations: [
      { min: 1, max: 2, level: 'Normal / Borderline', gu: 'સામાન્ય / બોર્ડરલાઇન', color: 'emerald', advice: 'Routine follow-up.' },
      { min: 3, max: 4, level: 'Mild to Moderate', gu: 'હળવી થી મધ્યમ', color: 'amber', advice: 'Outpatient management & regular review.' },
      { min: 5, max: 7, level: 'Marked to Extreme', gu: 'ગંભીર થી અતિગંભીર', color: 'red', advice: 'Intensive treatment / consider hospitalization.' },
    ],
  },
];

const COLOR_MAP = {
  emerald: {
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    card: 'bg-emerald-50/80 border-emerald-200 text-emerald-900',
    bar: 'bg-emerald-500',
  },
  yellow: {
    badge: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    card: 'bg-yellow-50/80 border-yellow-200 text-yellow-900',
    bar: 'bg-yellow-500',
  },
  amber: {
    badge: 'bg-amber-100 text-amber-800 border-amber-300',
    card: 'bg-amber-50/80 border-amber-200 text-amber-900',
    bar: 'bg-amber-500',
  },
  orange: {
    badge: 'bg-orange-100 text-orange-800 border-orange-300',
    card: 'bg-orange-50/80 border-orange-200 text-orange-900',
    bar: 'bg-orange-500',
  },
  red: {
    badge: 'bg-red-100 text-red-800 border-red-300',
    card: 'bg-red-50/80 border-red-200 text-red-900',
    bar: 'bg-red-600',
  },
};

export default function App() {
  // Load custom scales from localStorage
  const [scales, setScales] = useState(() => {
    try {
      const saved = localStorage.getItem('psychscale_custom_scales_v1');
      return saved ? [...DEFAULT_SCALES, ...JSON.parse(saved)] : DEFAULT_SCALES;
    } catch {
      return DEFAULT_SCALES;
    }
  });

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeScaleId, setActiveScaleId] = useState('phq9');
  const [showGujarati, setShowGujarati] = useState(true);

  // Patient metadata for EMR note
  const [patientId, setPatientId] = useState('');
  const [patientAgeSex, setPatientAgeSex] = useState('');

  // Answers state: { [scaleId]: { [itemIndex]: optionIndex } }
  const [answers, setAnswers] = useState({});
  const [copied, setCopied] = useState(false);

  // Custom Scale Modal State
  const [showAddModal, setShowAddModal] = useState(false);
  const [newScale, setNewScale] = useState({
    code: '',
    name: '',
    guName: '',
    category: 'Mood & Depression',
    instruction: 'Rate each item based on clinical assessment:',
    guInstruction: 'ક્લિનિકલ તપાસ મુજબ રેટિંગ આપો:',
    items: [{ q: '', gu: '' }],
    optionTemplate: '0-3', // '0-3' | '0-4' | '1-7'
  });

  const activeScale = useMemo(
    () => scales.find((s) => s.id === activeScaleId) || scales[0],
    [scales, activeScaleId]
  );

  const categories = useMemo(() => {
    const unique = Array.from(new Set(scales.map((s) => s.category)));
    return ['All', ...unique];
  }, [scales]);

  const filteredScales = useMemo(() => {
    return scales.filter((scale) => {
      const matchesCat = selectedCategory === 'All' || scale.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        scale.code.toLowerCase().includes(q) ||
        scale.name.toLowerCase().includes(q) ||
        scale.guName.toLowerCase().includes(q) ||
        scale.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [scales, selectedCategory, searchQuery]);

  const currentAnswers = answers[activeScale.id] || {};

  // Calculate total score, answered count, positive items, and interpretation
  const assessmentSummary = useMemo(() => {
    let totalScore = 0;
    let answeredCount = 0;
    const positiveFindings = [];

    // Minimum baseline score per item (0 for most scales, 1 for BPRS/CGI-S)
    const minItemScore = activeScale.items[0]?.options[0]?.score ?? 0;

    activeScale.items.forEach((item, idx) => {
      const selectedOptIdx = currentAnswers[idx];
      if (selectedOptIdx !== undefined) {
        answeredCount += 1;
        const opt = item.options[selectedOptIdx];
        totalScore += opt.score;

        if (opt.score > minItemScore) {
          positiveFindings.push({
            number: idx + 1,
            question: item.q,
            guQuestion: item.gu,
            optionLetter: String.fromCharCode(65 + selectedOptIdx), // A, B, C, D...
            optionLabel: opt.label,
            guOptionLabel: opt.gu,
            score: opt.score,
          });
        }
      }
    });

    const interpretation =
      activeScale.interpretations.find(
        (interp) => totalScore >= interp.min && totalScore <= interp.max
      ) || activeScale.interpretations[0];

    return {
      totalScore,
      answeredCount,
      totalItems: activeScale.items.length,
      positiveFindings,
      interpretation,
    };
  }, [activeScale, currentAnswers]);

  // Select an option
  const handleSelectOption = (itemIndex, optionIndex) => {
    setAnswers((prev) => ({
      ...prev,
      [activeScale.id]: {
        ...(prev[activeScale.id] || {}),
        [itemIndex]: optionIndex,
      },
    }));
  };

  // Reset current scale
  const handleReset = () => {
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[activeScale.id];
      return next;
    });
  };

  // Generate clean EMR Text
  const emrText = useMemo(() => {
    const dateStr = new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

    const headerLines = [
      `PSYCHIATRIC RATING SCALE ASSESSMENT (${dateStr})`,
      patientId || patientAgeSex
        ? `Patient: ${patientId || 'N/A'}${patientAgeSex ? ` | Age/Sex: ${patientAgeSex}` : ''}`
        : null,
      `Scale: ${activeScale.code} - ${activeScale.name}`,
      `Total Score: ${assessmentSummary.totalScore} / ${activeScale.maxScore} (${assessmentSummary.answeredCount}/${assessmentSummary.totalItems} items rated)`,
      `Severity Interpretation: ${assessmentSummary.interpretation?.level || 'N/A'}`,
      ``,
      `Positive / Endorsed Clinical Findings:`,
    ].filter((line) => line !== null);

    if (assessmentSummary.positiveFindings.length === 0) {
      headerLines.push(`- No positive clinical symptoms endorsed (All rated items at baseline).`);
    } else {
      assessmentSummary.positiveFindings.forEach((pf) => {
        headerLines.push(
          `${pf.number}. ${pf.question} -> [${pf.optionLetter}] ${pf.optionLabel} (Score: ${pf.score})`
        );
      });
    }

    if (assessmentSummary.interpretation?.advice) {
      headerLines.push(``, `Clinical Note: ${assessmentSummary.interpretation.advice}`);
    }

    return headerLines.join('\n');
  }, [activeScale, assessmentSummary, patientId, patientAgeSex]);

  const handleCopyEMR = async () => {
    try {
      await navigator.clipboard.writeText(emrText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      alert('Copy failed. Please select and copy from the EMR box manually.');
    }
  };

  // Save Custom Scale
  const handleSaveCustomScale = (e) => {
    e.preventDefault();
    if (!newScale.code.trim() || !newScale.name.trim()) return;

    const validItems = newScale.items.filter((i) => i.q.trim() !== '');
    if (validItems.length === 0) return;

    const getOptions = (tpl) => {
      if (tpl === '0-4') {
        return [
          { label: 'Absent', gu: 'ગેરહાજર', score: 0 },
          { label: 'Mild', gu: 'હળવું', score: 1 },
          { label: 'Moderate', gu: 'મધ્યમ', score: 2 },
          { label: 'Severe', gu: 'ગંભીર', score: 3 },
          { label: 'Extreme', gu: 'અતિશય ગંભીર', score: 4 },
        ];
      }
      if (tpl === '1-7') {
        return [
          { label: 'Not present', gu: 'ગેરહાજર', score: 1 },
          { label: 'Very mild', gu: 'ખૂબ હળવું', score: 2 },
          { label: 'Mild', gu: 'હળવું', score: 3 },
          { label: 'Moderate', gu: 'મધ્યમ', score: 4 },
          { label: 'Moderately severe', gu: 'મધ્યમ-ગંભીર', score: 5 },
          { label: 'Severe', gu: 'ગંભીર', score: 6 },
          { label: 'Extremely severe', gu: 'અતિશય ગંભીર', score: 7 },
        ];
      }
      return [
        { label: 'Not at all', gu: 'બિલકુલ નહીં', score: 0 },
        { label: 'Several days / Mild', gu: 'થોડા દિવસો / હળવું', score: 1 },
        { label: 'More than half / Moderate', gu: 'મધ્યમ', score: 2 },
        { label: 'Nearly every day / Severe', gu: 'લગભગ દરરોજ / ગંભીર', score: 3 },
      ];
    };

    const options = getOptions(newScale.optionTemplate);
    const maxPerItem = options[options.length - 1].score;
    const minPerItem = options[0].score;
    const totalMax = validItems.length * maxPerItem;
    const totalMin = validItems.length * minPerItem;
    const span = totalMax - totalMin;

    const created = {
      id: `custom_${Date.now()}`,
      isCustom: true,
      code: newScale.code.trim().toUpperCase(),
      name: newScale.name.trim(),
      guName: newScale.guName.trim() || 'કસ્ટમ સ્કેલ',
      category: newScale.category,
      guCategory: newScale.category,
      maxScore: totalMax,
      instruction: newScale.instruction,
      guInstruction: newScale.guInstruction,
      items: validItems.map((it) => ({
        q: it.q.trim(),
        gu: it.gu.trim() || 'ગુજરાતી અર્થ ઉમેરેલ નથી',
        options,
      })),
      interpretations: [
        { min: totalMin, max: Math.floor(totalMin + span * 0.25), level: 'Minimal / Normal', gu: 'સામાન્ય / નહિવત', color: 'emerald', advice: 'Routine clinical follow-up.' },
        { min: Math.floor(totalMin + span * 0.25) + 1, max: Math.floor(totalMin + span * 0.5), level: 'Mild Severity', gu: 'હળવી તીવ્રતા', color: 'yellow', advice: 'Psychoeducation and outpatient monitoring.' },
        { min: Math.floor(totalMin + span * 0.5) + 1, max: Math.floor(totalMin + span * 0.75), level: 'Moderate Severity', gu: 'મધ્યમ તીવ્રતા', color: 'amber', advice: 'Consider pharmacotherapy / structured intervention.' },
        { min: Math.floor(totalMin + span * 0.75) + 1, max: totalMax, level: 'Severe', gu: 'ગંભીર તીવ્રતા', color: 'red', advice: 'Intensive clinical management recommended.' },
      ],
    };

    const existingCustom = scales.filter((s) => s.isCustom);
    const updatedCustom = [...existingCustom, created];
    localStorage.setItem('psychscale_custom_scales_v1', JSON.stringify(updatedCustom));

    setScales([...DEFAULT_SCALES, ...updatedCustom]);
    setActiveScaleId(created.id);
    setShowAddModal(false);
    setNewScale({
      code: '',
      name: '',
      guName: '',
      category: 'Mood & Depression',
      instruction: 'Rate each item based on clinical assessment:',
      guInstruction: 'ક્લિનિકલ તપાસ મુજબ રેટિંગ આપો:',
      items: [{ q: '', gu: '' }],
      optionTemplate: '0-3',
    });
  };

  const handleDeleteCustomScale = (id, e) => {
    e.stopPropagation();
    const updatedCustom = scales.filter((s) => s.isCustom && s.id !== id);
    localStorage.setItem('psychscale_custom_scales_v1', JSON.stringify(updatedCustom));
    setScales([...DEFAULT_SCALES, ...updatedCustom]);
    if (activeScaleId === id) {
      setActiveScaleId('phq9');
    }
  };

  const interpColors =
    COLOR_MAP[assessmentSummary.interpretation?.color || 'emerald'] || COLOR_MAP.emerald;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* ====================================================================
          TOP CLINICAL HEADER
      ==================================================================== */}
      <header className="bg-teal-900 text-white shadow-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="bg-teal-700 p-2 rounded-lg">
              <Stethoscope className="w-6 h-6 text-teal-200" />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight tracking-tight">
                PsychScale <span className="text-teal-300 font-normal">OPD/Ward</span>
              </h1>
              <p className="text-xs text-teal-200">
                Bilingual Clinical Rating & EMR Tool (English + ગુજરાતી)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowGujarati(!showGujarati)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                showGujarati
                  ? 'bg-teal-700 border-teal-500 text-white'
                  : 'bg-teal-950/60 border-teal-700 text-teal-300'
              }`}
              title="Toggle Gujarati Translations"
            >
              <Languages className="w-4 h-4" />
              <span>ગુજરાતી: {showGujarati ? 'ON' : 'OFF'}</span>
            </button>

            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 transition shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Add Custom Scale</span>
            </button>
          </div>
        </div>
      </header>

      {/* ====================================================================
          MAIN WORKSPACE: SIDEBAR (SCALE PICKER) + ACTIVE ASSESSMENT AREA
      ==================================================================== */}
      <div className="max-w-7xl w-full mx-auto px-4 py-5 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT SIDEBAR: CATEGORIES & SCALES */}
        <aside className="lg:col-span-4 xl:col-span-3 space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-3.5 space-y-3">
            {/* Search Box */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search scale (PHQ, YMRS, ચિંતા...)"
                className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition ${
                    selectedCategory === cat
                      ? 'bg-teal-700 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Scale List */}
            <div className="space-y-1.5 max-h-[55vh] overflow-y-auto pr-1">
              {filteredScales.map((scale) => {
                const isActive = scale.id === activeScale.id;
                const answeredInScale = Object.keys(answers[scale.id] || {}).length;
                return (
                  <div
                    key={scale.id}
                    onClick={() => setActiveScaleId(scale.id)}
                    className={`w-full text-left p-2.5 rounded-lg border cursor-pointer transition flex items-center justify-between gap-2 ${
                      isActive
                        ? 'bg-teal-50 border-teal-600 shadow-xs'
                        : 'bg-white border-slate-100 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-xs font-bold px-1.5 py-0.5 rounded ${
                            isActive
                              ? 'bg-teal-700 text-white'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {scale.code}
                        </span>
                        <span className="text-[11px] text-slate-500 truncate">
                          {scale.category}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-slate-800 truncate mt-1">
                        {scale.name}
                      </p>
                      {showGujarati && (
                        <p className="text-xs text-teal-800 truncate">({scale.guName})</p>
                      )}
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      {answeredInScale > 0 && (
                        <span className="text-[11px] font-semibold bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded-full">
                          {answeredInScale}/{scale.items.length}
                        </span>
                      )}
                      {scale.isCustom && (
                        <button
                          onClick={(e) => handleDeleteCustomScale(scale.id, e)}
                          className="p-1 text-slate-400 hover:text-red-600 rounded"
                          title="Delete Custom Scale"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <ChevronRight
                        className={`w-4 h-4 ${
                          isActive ? 'text-teal-700' : 'text-slate-300'
                        }`}
                      />
                    </div>
                  </div>
                );
              })}

              {filteredScales.length === 0 && (
                <p className="text-center text-xs text-slate-400 py-6">
                  No matching scale found.
                </p>
              )}
            </div>
          </div>
        </aside>

        {/* RIGHT MAIN AREA: ACTIVE SCALE QUESTIONNAIRE + SCORE + EMR OUTPUT */}
        <main className="lg:col-span-8 xl:col-span-9 space-y-5">
          {/* Patient Quick Info Bar (Optional for EMR Header) */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3 flex-1">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                <ClipboardList className="w-4 h-4 text-teal-700" />
                <span>EMR Patient Info (Optional):</span>
              </div>
              <input
                type="text"
                value={patientId}
                onChange={(e) => setPatientId(e.target.value)}
                placeholder="Patient Name / UHID"
                className="px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 w-44"
              />
              <input
                type="text"
                value={patientAgeSex}
                onChange={(e) => setPatientAgeSex(e.target.value)}
                placeholder="Age / Sex (e.g. 32/M)"
                className="px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 w-36"
              />
            </div>

            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-red-700 bg-slate-100 hover:bg-red-50 rounded-lg transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear Marks (રીસેટ)</span>
            </button>
          </div>

          {/* Sticky Live Score & Interpretation Banner */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 sticky top-[62px] z-20">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 text-xs font-bold bg-teal-800 text-white rounded">
                    {activeScale.code}
                  </span>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900">
                    {activeScale.name}
                  </h2>
                </div>
                {showGujarati && (
                  <p className="text-sm font-medium text-teal-800 mt-0.5">
                    ({activeScale.guName})
                  </p>
                )}
              </div>

              {/* Live Score Pill */}
              <div className="flex items-center gap-3 bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-200">
                <div className="text-right">
                  <div className="text-[11px] uppercase tracking-wider font-semibold text-slate-500">
                    Total Score ({assessmentSummary.answeredCount}/{assessmentSummary.totalItems})
                  </div>
                  <div className="text-2xl font-extrabold text-teal-900 leading-none mt-0.5">
                    {assessmentSummary.totalScore}{' '}
                    <span className="text-sm font-normal text-slate-400">
                      / {activeScale.maxScore}
                    </span>
                  </div>
                </div>

                {assessmentSummary.interpretation && (
                  <div
                    className={`px-3 py-1.5 rounded-lg border text-xs font-bold ${interpColors.badge}`}
                  >
                    <div>{assessmentSummary.interpretation.level}</div>
                    {showGujarati && (
                      <div className="font-medium opacity-90">
                        ({assessmentSummary.interpretation.gu})
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Instructions Box */}
          <div className="bg-teal-50/70 border border-teal-200 rounded-xl px-4 py-3 text-sm text-teal-950">
            <p className="font-medium">{activeScale.instruction}</p>
            {showGujarati && (
              <p className="text-teal-800 text-xs mt-0.5">({activeScale.guInstruction})</p>
            )}
          </div>

          {/* Questions List */}
          <div className="space-y-3.5">
            {activeScale.items.map((item, itemIdx) => {
              const selectedOptIdx = currentAnswers[itemIdx];
              const isAnswered = selectedOptIdx !== undefined;

              return (
                <div
                  key={itemIdx}
                  className={`bg-white rounded-xl border p-4 transition ${
                    isAnswered
                      ? 'border-teal-300 shadow-xs'
                      : 'border-slate-200'
                  }`}
                >
                  {/* Question Header */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                      <span className="inline-block text-xs font-bold text-teal-800 bg-teal-100 px-2 py-0.5 rounded mr-2">
                        Q{itemIdx + 1}
                      </span>
                      <span className="font-semibold text-slate-900 text-sm sm:text-base">
                        {item.q}
                      </span>
                      {showGujarati && (
                        <p className="text-sm text-teal-800 font-medium mt-1 pl-1">
                          ({item.gu})
                        </p>
                      )}
                    </div>

                    {isAnswered && (
                      <span className="text-xs font-bold text-teal-700 bg-teal-50 border border-teal-200 px-2 py-0.5 rounded shrink-0">
                        +{item.options[selectedOptIdx].score} pt
                      </span>
                    )}
                  </div>

                  {/* Tick-Mark Options Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                    {item.options.map((opt, optIdx) => {
                      const isSelected = selectedOptIdx === optIdx;
                      const letter = String.fromCharCode(65 + optIdx); // A, B, C, D...

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => handleSelectOption(itemIdx, optIdx)}
                          className={`text-left p-2.5 rounded-lg border transition flex items-start gap-2.5 ${
                            isSelected
                              ? 'bg-teal-700 border-teal-800 text-white shadow-xs'
                              : 'bg-slate-50/80 hover:bg-teal-50/60 border-slate-200 text-slate-800'
                          }`}
                        >
                          {/* Checkbox / Radio Indicator */}
                          <span
                            className={`w-5 h-5 rounded flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                              isSelected
                                ? 'bg-white text-teal-800'
                                : 'bg-white border border-slate-300 text-slate-600'
                            }`}
                          >
                            {isSelected ? '✓' : letter}
                          </span>

                          <div className="min-w-0 flex-1">
                            <div className="text-xs sm:text-sm font-semibold leading-snug">
                              {opt.label}{' '}
                              <span
                                className={`text-[11px] font-normal ${
                                  isSelected ? 'text-teal-200' : 'text-slate-400'
                                }`}
                              >
                                [{opt.score}]
                              </span>
                            </div>
                            {showGujarati && (
                              <div
                                className={`text-xs mt-0.5 leading-snug ${
                                  isSelected ? 'text-teal-100' : 'text-teal-800'
                                }`}
                              >
                                ({opt.gu})
                              </div>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* ==================================================================
              FINAL SUMMARY, INTERPRETATION, POSITIVE ITEMS & ONE-CLICK EMR COPY
          ================================================================== */}
          <section className="bg-white rounded-2xl border-2 border-teal-700/30 shadow-md overflow-hidden">
            <div className="bg-teal-900 text-white px-5 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-teal-300" />
                <h3 className="font-bold text-base">
                  Final Score, Interpretation & Positive Findings (EMR Summary)
                </h3>
              </div>
              <span className="text-xs bg-teal-800 px-2.5 py-1 rounded-full text-teal-200">
                {assessmentSummary.answeredCount} / {assessmentSummary.totalItems} Rated
              </span>
            </div>

            <div className="p-5 space-y-5">
              {/* 1. Score & Severity Interpretation Card */}
              {assessmentSummary.interpretation && (
                <div className={`p-4 rounded-xl border ${interpColors.card}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider opacity-75">
                        Severity Interpretation (તારણ)
                      </span>
                      <h4 className="text-lg font-extrabold mt-0.5">
                        {assessmentSummary.interpretation.level}{' '}
                        {showGujarati && (
                          <span className="font-semibold">
                            ({assessmentSummary.interpretation.gu})
                          </span>
                        )}
                      </h4>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-semibold opacity-75">Final Score</span>
                      <div className="text-2xl font-black">
                        {assessmentSummary.totalScore} / {activeScale.maxScore}
                      </div>
                    </div>
                  </div>
                  <p className="text-sm mt-2 pt-2 border-t border-current/15 font-medium">
                    Clinical Guidance: {assessmentSummary.interpretation.advice}
                  </p>
                </div>
              )}

              {/* 2. Extracted Positive / Marked Points List */}
              <div>
                <h4 className="text-sm font-bold text-slate-800 flex items-center gap-1.5 mb-2.5">
                  <CheckCircle2 className="w-4 h-4 text-teal-700" />
                  <span>
                    Positive Marked Items (જે પોઈન્ટ પોઝિટિવ આવ્યા છે તે નીચે મુજબ છે):
                  </span>
                </h4>

                {assessmentSummary.positiveFindings.length === 0 ? (
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm text-slate-500 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>
                      No positive items marked yet (or all marked items are at baseline 0).
                    </span>
                  </div>
                ) : (
                  <div className="bg-slate-50 border border-slate-200 rounded-xl divide-y divide-slate-200">
                    {assessmentSummary.positiveFindings.map((pf) => (
                      <div
                        key={pf.number}
                        className="p-3 flex flex-wrap items-center justify-between gap-2 text-sm"
                      >
                        <div>
                          <span className="font-bold text-teal-800 mr-1.5">
                            {pf.number}.
                          </span>
                          <span className="font-medium text-slate-900">{pf.question}</span>
                          {showGujarati && (
                            <span className="text-xs text-teal-800 ml-1.5">
                              ({pf.guQuestion})
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5 bg-teal-100 text-teal-900 px-2.5 py-1 rounded-lg text-xs font-bold">
                          <span>[{pf.optionLetter}]</span>
                          <span>{pf.optionLabel}</span>
                          {showGujarati && <span>({pf.guOptionLabel})</span>}
                          <span className="ml-1 bg-teal-800 text-white px-1.5 py-0.5 rounded">
                            +{pf.score}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* 3. One-Click EMR Copy Box */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Hospital EMR Ready Note (કોપી કરીને EMR માં પેસ્ટ કરો)
                  </label>
                  <button
                    onClick={handleCopyEMR}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold text-white shadow-sm transition ${
                      copied
                        ? 'bg-emerald-600'
                        : 'bg-teal-700 hover:bg-teal-800'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Copied to Clipboard! (કોપી થઈ ગયું)</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy for EMR (EMR માટે કોપી કરો)</span>
                      </>
                    )}
                  </button>
                </div>

                <textarea
                  readOnly
                  value={emrText}
                  rows={Math.min(14, Math.max(7, assessmentSummary.positiveFindings.length + 7))}
                  className="w-full font-mono text-xs bg-slate-900 text-emerald-300 p-3.5 rounded-xl border border-slate-700 focus:outline-none"
                />
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* ====================================================================
          ADD CUSTOM SCALE MODAL (FOR DEPARTMENT-SPECIFIC SCALES)
      ==================================================================== */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="px-5 py-4 bg-teal-900 text-white flex items-center justify-between">
              <h3 className="font-bold text-base">
                Add New Psychiatry Scale (નવો સ્કેલ ઉમેરો)
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1 hover:bg-teal-800 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={handleSaveCustomScale}
              className="p-5 overflow-y-auto space-y-4 text-sm"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Short Code *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. EPDS / AUDIT"
                    value={newScale.code}
                    onChange={(e) => setNewScale({ ...newScale, code: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Full Scale Name (English) *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Edinburgh Postnatal Depression Scale"
                    value={newScale.name}
                    onChange={(e) => setNewScale({ ...newScale, name: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Gujarati Name (ગુજરાતી નામ)
                  </label>
                  <input
                    type="text"
                    placeholder="દા.ત. પ્રસૂતિ પછીની ઉદાસીનતા સ્કેલ"
                    value={newScale.guName}
                    onChange={(e) => setNewScale({ ...newScale, guName: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Category
                  </label>
                  <select
                    value={newScale.category}
                    onChange={(e) =>
                      setNewScale({ ...newScale, category: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                  >
                    <option value="Mood & Depression">Mood & Depression</option>
                    <option value="Anxiety & OCD">Anxiety & OCD</option>
                    <option value="Psychosis">Psychosis</option>
                    <option value="Substance Withdrawal">Substance Withdrawal</option>
                    <option value="General / Cognition">General / Cognition</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Scoring Option Format
                </label>
                <select
                  value={newScale.optionTemplate}
                  onChange={(e) =>
                    setNewScale({ ...newScale, optionTemplate: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                >
                  <option value="0-3">0 to 3 (4 Options: Not at all -> Nearly every day)</option>
                  <option value="0-4">0 to 4 (5 Options: Absent -> Extreme)</option>
                  <option value="1-7">1 to 7 (7 Options: Not present -> Extremely severe)</option>
                </select>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-700">
                    Questions / Items (English + Gujarati)
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setNewScale({
                        ...newScale,
                        items: [...newScale.items, { q: '', gu: '' }],
                      })
                    }
                    className="text-xs font-bold text-teal-700 hover:underline flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Question
                  </button>
                </div>

                {newScale.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-2.5 bg-slate-50 rounded-lg border border-slate-200"
                  >
                    <input
                      type="text"
                      required
                      placeholder={`Q${idx + 1} in English`}
                      value={item.q}
                      onChange={(e) => {
                        const updated = [...newScale.items];
                        updated[idx].q = e.target.value;
                        setNewScale({ ...newScale, items: updated });
                      }}
                      className="px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded"
                    />
                    <input
                      type="text"
                      placeholder={`પ્રશ્ન ${idx + 1} ગુજરાતીમાં`}
                      value={item.gu}
                      onChange={(e) => {
                        const updated = [...newScale.items];
                        updated[idx].gu = e.target.value;
                        setNewScale({ ...newScale, items: updated });
                      }}
                      className="px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded"
                    />
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-slate-200 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 bg-slate-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold text-white bg-teal-700 hover:bg-teal-800 rounded-lg"
                >
                  Save Scale
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}