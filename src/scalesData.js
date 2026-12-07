// ============================================================================
// 1. DEFAULT CLINICAL SCALES DATABASE (ENGLISH + GUJARATI IN BRACKETS)
// ============================================================================
export const DEFAULT_SCALES = [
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
// ==========================================================================
  // PANSS-30 (Positive and Negative Syndrome Scale - Full 30 Items)
  // ==========================================================================
  {
    id: 'panss',
    code: 'PANSS-30',
    name: 'Positive and Negative Syndrome Scale (30-Item)',
    guName: 'પોઝિટિવ અને નેગેટિવ સિન્ડ્રોમ સ્કેલ (સ્કિઝોફ્રેનિયા)',
    category: 'Psychosis',
    guCategory: 'સાયકોસિસ / સ્કિઝોફ્રેનિયા',
    maxScore: 210,
    instruction:
      'Rate each item from 1 (Absent) to 7 (Extreme). Minimum total score = 30. Subscales: Positive P1–P7 (7–49), Negative N1–N7 (7–49), General Psychopathology G1–G16 (16–112).',
    guInstruction:
      'દરેક લક્ષણને ૧ (ગેરહાજર) થી ૭ (અતિશય ગંભીર) સુધી રેટ કરો. ન્યૂનતમ સ્કોર = ૩૦.',
    subscaleConfig: [
      { label: 'Positive Scale (P1–P7)', gu: 'પોઝિટિવ લક્ષણો', start: 0, end: 6, max: 49 },
      { label: 'Negative Scale (N1–N7)', gu: 'નેગેટિવ લક્ષણો', start: 7, end: 13, max: 49 },
      { label: 'General Psychopathology (G1–G16)', gu: 'સામાન્ય સાયકોપેથોલોજી', start: 14, end: 29, max: 112 },
    ],
    items: [
      // POSITIVE SCALE (P1 - P7)
      {
        q: 'P1. Delusions (Unfounded, unrealistic, and idiosyncratic beliefs)',
        gu: 'દ્રઢ ભ્રમણાઓ (ખોટી અને અવાસ્તવિક માન્યતાઓ)',
        options: [
          { label: 'Absent', gu: 'ગેરહાજર', score: 1 },
          { label: 'Minimal (Questionable pathology)', gu: 'ખૂબ હળવું / શંકાસ્પદ', score: 2 },
          { label: 'Mild (1–2 vague, uncrystallized delusions)', gu: 'હળવું (૧-૨ અસ્પષ્ટ ભ્રમણાઓ)', score: 3 },
          { label: 'Moderate (Kaleidoscopic or few well-formed delusions)', gu: 'મધ્યમ (ક્યારેક વર્તન પર અસર કરે)', score: 4 },
          { label: 'Moderate severe (Numerous well-formed delusions)', gu: 'મધ્યમ-ગંભીર (ઘણી સ્પષ્ટ ભ્રમણાઓ)', score: 5 },
          { label: 'Severe (Crystallized, systematized delusions)', gu: 'ગંભીર (વ્યવસ્થિત અને દ્રઢ ભ્રમણાઓ)', score: 6 },
          { label: 'Extreme (Dominates life; jeopardizes safety)', gu: 'અતિશય ગંભીર (જીવન અને સુરક્ષા પર અસર)', score: 7 },
        ],
      },
      {
        q: 'P2. Conceptual Disorganization (Circumstantiality, tangentiality, loose associations, thought block)',
        gu: 'વિચારોમાં અવ્યવસ્થા / અસંબદ્ધ બોલવું',
        options: [
          { label: 'Absent', gu: 'ગેરહાજર', score: 1 },
          { label: 'Minimal', gu: 'ખૂબ હળવું', score: 2 },
          { label: 'Mild (Circumstantial, tangential, paralogical)', gu: 'હળવું (ફેરવીને કે આડુંઅવળું બોલવું)', score: 3 },
          { label: 'Moderate (Loose/irrelevant on complex topics)', gu: 'મધ્યમ (જટિલ વાતમાં અસંબદ્ધ થઈ જવું)', score: 4 },
          { label: 'Moderate severe (Frequent irrelevances/disconnectedness)', gu: 'મધ્યમ-ગંભીર (વારંવાર અસંબદ્ધ વિચારો)', score: 5 },
          { label: 'Severe (Seriously derailed, internally inconsistent)', gu: 'ગંભીર (સતત અસંબદ્ધ વાણી)', score: 6 },
          { label: 'Extreme (Incoherent, "word salad", or mutism)', gu: 'અતિશય ગંભીર (બિલકુલ ન સમજાય તેવું / મૌન)', score: 7 },
        ],
      },
      {
        q: 'P3. Hallucinatory Behavior (Auditory, visual, olfactory, or somatic perceptions without stimuli)',
        gu: 'ભ્રામક અનુભવો (અવાજો સંભળાવા / દેખાવું)',
        options: [
          { label: 'Absent', gu: 'ગેરહાજર', score: 1 },
          { label: 'Minimal', gu: 'ખૂબ હળવું', score: 2 },
          { label: 'Mild (1–2 infrequent hallucinations)', gu: 'હળવું (ક્યારેક અવાજો સંભળાવા)', score: 3 },
          { label: 'Moderate (Frequent but not continuous)', gu: 'મધ્યમ (વારંવાર થાય પણ સતત નહીં)', score: 4 },
          { label: 'Moderate severe (Frequent, multiple modalities, distorts behavior)', gu: 'મધ્યમ-ગંભીર (વર્તન પર અસર કરે)', score: 5 },
          { label: 'Severe (Almost continuous, treats as real)', gu: 'ગંભીર (લગભગ સતત, સાચું માને છે)', score: 6 },
          { label: 'Extreme (Totally preoccupied; command hallucinations)', gu: 'અતિશય ગંભીર (આદેશ આપતા અવાજો મુજબ વર્તે)', score: 7 },
        ],
      },
      {
        q: 'P4. Excitement (Hyperactivity, heightened responsivity, hypervigilance, mood lability)',
        gu: 'અતિશય ઉત્તેજના અને ચંચળતા',
        options: [
          { label: 'Absent', gu: 'ગેરહાજર', score: 1 },
          { label: 'Minimal', gu: 'ખૂબ હળવું', score: 2 },
          { label: 'Mild (Slightly agitated, mildly overaroused)', gu: 'હળવું (થોડી અસ્વસ્થતા)', score: 3 },
          { label: 'Moderate (Clearly evident agitation affecting speech/mobility)', gu: 'મધ્યમ (સ્પષ્ટ ઉત્તેજના અને ઝડપી બોલવું)', score: 4 },
          { label: 'Moderate severe (Significant hyperactivity, hard to sit still)', gu: 'મધ્યમ-ગંભીર (થોડી મિનિટ પણ બેસી ન શકે)', score: 5 },
          { label: 'Severe (Dominates interview, affects eating/sleeping)', gu: 'ગંભીર (ખાવા-ઊંઘવા પર અસર)', score: 6 },
          { label: 'Extreme (Incoherence and exhaustion)', gu: 'અતિશય ગંભીર (સતત ઉશ્કેરાટ અને થાક)', score: 7 },
        ],
      },
      {
        q: 'P5. Grandiosity (Exaggerated self-opinion, convictions of superiority, wealth, power)',
        gu: 'પોતે મહાન હોવાનો ભ્રમ (Grandiosity)',
        options: [
          { label: 'Absent', gu: 'ગેરહાજર', score: 1 },
          { label: 'Minimal', gu: 'ખૂબ હળવું', score: 2 },
          { label: 'Mild (Some expansiveness or boastfulness)', gu: 'હળવું (બડાઈ મારવી)', score: 3 },
          { label: 'Moderate (Feels distinctly superior; poorly formed delusions)', gu: 'મધ્યમ (પોતાને બીજાથી શ્રેષ્ઠ સમજે)', score: 4 },
          { label: 'Moderate severe (Clear-cut grandiose delusions)', gu: 'મધ્યમ-ગંભીર (સ્પષ્ટ મહાનતાનો ભ્રમ)', score: 5 },
          { label: 'Severe (Delusions across multiple parameters, acted upon)', gu: 'ગંભીર (શક્તિ/સંપત્તિના ભ્રમ મુજબ વર્તે)', score: 6 },
          { label: 'Extreme (Dominated by bizarre grandiose delusions)', gu: 'અતિશય ગંભીર (વિચિત્ર મહાનતાના ભ્રમમાં ડૂબેલો)', score: 7 },
        ],
      },
      {
        q: 'P6. Suspiciousness / Persecution (Guardedness, distrust, persecutory delusions)',
        gu: 'શંકાશીલતા / લોકો નુકસાન કરશે તેવો ભ્રમ',
        options: [
          { label: 'Absent', gu: 'ગેરહાજર', score: 1 },
          { label: 'Minimal', gu: 'ખૂબ હળવું', score: 2 },
          { label: 'Mild (Guarded or openly distrustful)', gu: 'હળવું (સાવચેત અને અવિશ્વાસુ)', score: 3 },
          { label: 'Moderate (Distrustfulness intrudes on interview)', gu: 'મધ્યમ (સ્પષ્ટ શંકાશીલ વલણ)', score: 4 },
          { label: 'Moderate severe (Marked distrust disrupting relationships)', gu: 'મધ્યમ-ગંભીર (સંબંધો બગાડે તેવી શંકા)', score: 5 },
          { label: 'Severe (Clear-cut pervasive persecutory delusions)', gu: 'ગંભીર (લોકો પાછળ પડ્યા હોવાનો દ્રઢ ભ્રમ)', score: 6 },
          { label: 'Extreme (Systematized persecutory delusions dominate life)', gu: 'અતિશય ગંભીર (ષડયંત્રના ભ્રમમાં સંપૂર્ણ જકડાયેલો)', score: 7 },
        ],
      },
      {
        q: 'P7. Hostility (Verbal/nonverbal anger, resentment, sarcasm, verbal abuse, assault)',
        gu: 'દુશ્મનાવટ અને ગુસ્સાવાળું વલણ',
        options: [
          { label: 'Absent', gu: 'ગેરહાજર', score: 1 },
          { label: 'Minimal', gu: 'ખૂબ હળવું', score: 2 },
          { label: 'Mild (Sarcasm, disrespect, occasional irritability)', gu: 'હળવું (કટાક્ષ અને ક્યારેક ચીડ)', score: 3 },
          { label: 'Moderate (Overtly hostile, frequent irritability)', gu: 'મધ્યમ (સ્પષ્ટ ગુસ્સો અને નારાજગી)', score: 4 },
          { label: 'Moderate severe (Highly irritable, verbally abusive/threatening)', gu: 'મધ્યમ-ગંભીર (ગાળો બોલવી કે ધમકી આપવી)', score: 5 },
          { label: 'Severe (Violent/destructive, not physically assaultive)', gu: 'ગંભીર (તોડફોડ અને અસહકાર)', score: 6 },
          { label: 'Extreme (Physical assault toward others)', gu: 'અતિશય ગંભીર (બીજા પર શારીરિક હુમલો)', score: 7 },
        ],
      },

      // NEGATIVE SCALE (N1 - N7)
      {
        q: 'N1. Blunted Affect (Diminished facial expression, modulation of feelings, gestures)',
        gu: 'ચહેરા પર લાગણીઓનો અભાવ (સપાટ ભાવ)',
        options: [
          { label: 'Absent', gu: 'ગેરહાજર', score: 1 },
          { label: 'Minimal', gu: 'ખૂબ હળવું', score: 2 },
          { label: 'Mild (Stilted, forced, or artificial expressions)', gu: 'હળવું (કૃત્રિમ હાવભાવ)', score: 3 },
          { label: 'Moderate (Reduced range of facial expression; dull)', gu: 'મધ્યમ (ચહેરા પર ઓછા હાવભાવ)', score: 4 },
          { label: 'Moderate severe (Affect generally flat)', gu: 'મધ્યમ-ગંભીર (લગભગ સપાટ ચહેરો)', score: 5 },
          { label: 'Severe (Marked flatness and deficiency of emotions)', gu: 'ગંભીર (લાગણીઓનો તીવ્ર અભાવ)', score: 6 },
          { label: 'Extreme (Barren or "wooden" expression constantly)', gu: 'અતિશય ગંભીર (પથ્થર જેવો ભાવહીન ચહેરો)', score: 7 },
        ],
      },
      {
        q: 'N2. Emotional Withdrawal (Lack of interest, involvement, affective commitment to life)',
        gu: 'લાગણીઓથી અલિપ્ત રહેવું',
        options: [
          { label: 'Absent', gu: 'ગેરહાજર', score: 1 },
          { label: 'Minimal', gu: 'ખૂબ હળવું', score: 2 },
          { label: 'Mild (Usually lacks initiative, deficient interest)', gu: 'હળવું (રસ અને પહેલનો અભાવ)', score: 3 },
          { label: 'Moderate (Distanced emotionally, can be engaged with effort)', gu: 'મધ્યમ (લાગણીથી દૂર, સમજાવવાથી વાત કરે)', score: 4 },
          { label: 'Moderate severe (Clearly detached, docile, purposeless)', gu: 'મધ્યમ-ગંભીર (કોઈનામાં રસ ન લે)', score: 5 },
          { label: 'Severe (Limited conversation, neglects personal functions)', gu: 'ગંભીર (પોતાની સંભાળ પણ ન રાખે)', score: 6 },
          { label: 'Extreme (Totally withdrawn, uncommunicative, neglectful)', gu: 'અતિશય ગંભીર (સંપૂર્ણ અલિપ્ત અને મૌન)', score: 7 },
        ],
      },
      {
        q: 'N3. Poor Rapport (Lack of interpersonal empathy, openness, closeness with interviewer)',
        gu: 'વાતચીતમાં જોડાણ અને સહાનુભૂતિનો અભાવ',
        options: [
          { label: 'Absent', gu: 'ગેરહાજર', score: 1 },
          { label: 'Minimal', gu: 'ખૂબ હળવું', score: 2 },
          { label: 'Mild (Stilted, strained, or impersonal tone)', gu: 'હળવું (ઔપચારિક અને અંતર રાખીને વાત કરે)', score: 3 },
          { label: 'Moderate (Aloof, mechanical answers, acts bored)', gu: 'મધ્યમ (યાંત્રિક જવાબ આપે, કંટાળેલો લાગે)', score: 4 },
          { label: 'Moderate severe (Avoids eye/face contact; impedes interview)', gu: 'મધ્યમ-ગંભીર (આંખ ન મિલાવે)', score: 5 },
          { label: 'Severe (Highly indifferent, perfunctory answers)', gu: 'ગંભીર (તદ્દન ઉદાસીન અને ટૂંકા જવાબ)', score: 6 },
          { label: 'Extreme (Totally uninvolved, avoids all interaction)', gu: 'અતિશય ગંભીર (સંપૂર્ણ અસંપર્ક)', score: 7 },
        ],
      },
      {
        q: 'N4. Passive / Apathetic Social Withdrawal (Diminished social initiative due to passivity/avolition)',
        gu: 'ઉદાસીનતા અને સામાજિક અલિપ્તતા',
        options: [
          { label: 'Absent', gu: 'ગેરહાજર', score: 1 },
          { label: 'Minimal', gu: 'ખૂબ હળવું', score: 2 },
          { label: 'Mild (Engages only when approached first)', gu: 'હળવું (સામેથી બોલાવે તો જ વાત કરે)', score: 3 },
          { label: 'Moderate (Passively goes along, recedes into background)', gu: 'મધ્યમ (નિષ્ક્રિય રીતે એક ખૂણામાં રહે)', score: 4 },
          { label: 'Moderate severe (Participates in minority of activities)', gu: 'મધ્યમ-ગંભીર (ખૂબ ઓછું હળેમળે)', score: 5 },
          { label: 'Severe (Apathetic and isolated, few social contacts)', gu: 'ગંભીર (એકલવાયું જીવન)', score: 6 },
          { label: 'Extreme (Profoundly apathetic, socially isolated, neglectful)', gu: 'અતિશય ગંભીર (સમાજથી સંપૂર્ણ કપાયેલો)', score: 7 },
        ],
      },
      {
        q: 'N5. Difficulty in Abstract Thinking (Concrete thinking on proverbs & similarities)',
        gu: 'ગૂઢ કે અમૂર્ત વિચાર સમજવામાં મુશ્કેલી (કહેવતો ન સમજવી)',
        options: [
          { label: 'Absent', gu: 'ગેરહાજર', score: 1 },
          { label: 'Minimal', gu: 'ખૂબ હળવું', score: 2 },
          { label: 'Mild (Literal interpretations to difficult proverbs)', gu: 'હળવું (અઘરી કહેવતોનો શાબ્દિક અર્થ કરે)', score: 3 },
          { label: 'Moderate (Often utilizes concrete mode)', gu: 'મધ્યમ (મોટાભાગે સીધો/શાબ્દિક અર્થ જ સમજે)', score: 4 },
          { label: 'Moderate severe (Deals primarily in concrete mode)', gu: 'મધ્યમ-ગંભીર (કહેવતો અને સમાનતા ન સમજે)', score: 5 },
          { label: 'Severe (Unable to grasp abstract meaning of any proverbs)', gu: 'ગંભીર (કોઈ પણ કહેવતનો અર્થ ન સમજે)', score: 6 },
          { label: 'Extreme (Only concrete mode; cannot classify simple items)', gu: 'અતિશય ગંભીર (સામાન્ય વર્ગીકરણ પણ ન કરી શકે)', score: 7 },
        ],
      },
      {
        q: 'N6. Lack of Spontaneity and Flow of Conversation (Diminished verbal productivity)',
        gu: 'વાતચીતમાં સહજતા અને પ્રવાહનો અભાવ',
        options: [
          { label: 'Absent', gu: 'ગેરહાજર', score: 1 },
          { label: 'Minimal', gu: 'ખૂબ હળવું', score: 2 },
          { label: 'Mild (Brief answers, requires direct questions)', gu: 'હળવું (ટૂંકા જવાબ, વારંવાર પૂછવું પડે)', score: 3 },
          { label: 'Moderate (Uneven/halting conversation, needs leading)', gu: 'મધ્યમ (અટકી અટકીને વાત કરે)', score: 4 },
          { label: 'Moderate severe (Replies with only 1–2 brief sentences)', gu: 'મધ્યમ-ગંભીર (માત્ર ૧-૨ વાક્યમાં જવાબ આપે)', score: 5 },
          { label: 'Severe (Limited to a few words/short phrases)', gu: 'ગંભીર (માત્ર થોડા શબ્દો જ બોલે)', score: 6 },
          { label: 'Extreme (Occasional utterance at most; conversation impossible)', gu: 'અતિશય ગંભીર (વાતચીત અશક્ય)', score: 7 },
        ],
      },
      {
        q: 'N7. Stereotyped Thinking (Rigid, repetitious, or barren thought content)',
        gu: 'જડ અને એકના એક વિચારોનું પુનરાવર્તન',
        options: [
          { label: 'Absent', gu: 'ગેરહાજર', score: 1 },
          { label: 'Minimal', gu: 'ખૂબ હળવું', score: 2 },
          { label: 'Mild (Some rigidity in attitudes or beliefs)', gu: 'હળવું (વિચારોમાં થોડી જડતા)', score: 3 },
          { label: 'Moderate (Revolves around recurrent theme)', gu: 'મધ્યમ (એક જ વિષય પર વાત ફર્યા કરે)', score: 4 },
          { label: 'Moderate severe (Limited to 2–3 dominating topics)', gu: 'મધ્યમ-ગંભીર (માત્ર ૨-૩ વિષય પર જ અટકી રહે)', score: 5 },
          { label: 'Severe (Uncontrolled repetition of demands/ideas)', gu: 'ગંભીર (એકની એક વાતનું અનિયંત્રિત રટણ)', score: 6 },
          { label: 'Extreme (Dominated by constant repetition of fixed ideas)', gu: 'અતિશય ગંભીર (સતત એક જ રટણ)', score: 7 },
        ],
      },

      // GENERAL PSYCHOPATHOLOGY SCALE (G1 - G16)
      {
        q: 'G1. Somatic Concern (Physical complaints or beliefs about bodily illness)',
        gu: 'શારીરિક બીમારીની અતિશય ચિંતા',
        options: [
          { label: 'Absent', gu: 'ગેરહાજર', score: 1 },
          { label: 'Minimal', gu: 'ખૂબ હળવું', score: 2 },
          { label: 'Mild (Distinctly concerned, desires reassurance)', gu: 'હળવું (તબિયત વિશે પૂછ્યા કરે)', score: 3 },
          { label: 'Moderate (Complains of poor health, allayed by reassurance)', gu: 'મધ્યમ (ફરિયાદ કરે પણ સમજાવવાથી માને)', score: 4 },
          { label: 'Moderate severe (Frequent complaints or 1–2 somatic delusions)', gu: 'મધ્યમ-ગંભીર (વારંવાર શારીરિક ફરિયાદો)', score: 5 },
          { label: 'Severe (Preoccupied by clear-cut somatic delusions)', gu: 'ગંભીર (શારીરિક બીમારીનો દ્રઢ ભ્રમ)', score: 6 },
          { label: 'Extreme (Catastrophic somatic delusions dominate thinking)', gu: 'અતિશય ગંભીર (ગંભીર રોગના ભ્રમમાં ડૂબેલો)', score: 7 },
        ],
      },
      {
        q: 'G2. Anxiety (Subjective nervousness, worry, apprehension, or panic)',
        gu: 'ચિંતા અને ગભરામણ',
        options: [
          { label: 'Absent', gu: 'ગેરહાજર', score: 1 },
          { label: 'Minimal', gu: 'ખૂબ હળવું', score: 2 },
          { label: 'Mild (Some worry/restlessness, no physical signs)', gu: 'હળવું (થોડી ચિંતા)', score: 3 },
          { label: 'Moderate (Distinct nervousness with mild tremor/sweating)', gu: 'મધ્યમ (ગભરામણ સાથે પરસેવો/ધ્રુજારી)', score: 4 },
          { label: 'Moderate severe (Significant tension, palpitations, poor sleep)', gu: 'મધ્યમ-ગંભીર (ધબકારા, અનિદ્રા, તણાવ)', score: 5 },
          { label: 'Severe (Almost constant fear, phobias, marked restlessness)', gu: 'ગંભીર (લગભગ સતત ડર અને બેચેની)', score: 6 },
          { label: 'Extreme (Life disrupted by constant anxiety / panic attacks)', gu: 'અતિશય ગંભીર (તીવ્ર પેનિક એટેક)', score: 7 },
        ],
      },
      {
        q: 'G3. Guilt Feelings (Sense of remorse or self-blame for real or imagined misdeeds)',
        gu: 'અપરાધભાવ લાગવો',
        options: [
          { label: 'Absent', gu: 'ગેરહાજર', score: 1 },
          { label: 'Minimal', gu: 'ખૂબ હળવું', score: 2 },
          { label: 'Mild (Vague guilt on questioning)', gu: 'હળવું (પૂછવા પર થોડો અપરાધભાવ)', score: 3 },
          { label: 'Moderate (Distinct concern over real incident, not preoccupied)', gu: 'મધ્યમ (જૂની ભૂલનો અફસોસ)', score: 4 },
          { label: 'Moderate severe (Strong guilt, believes deserves punishment)', gu: 'મધ્યમ-ગંભીર (સજા મળવી જોઈએ તેવું લાગે)', score: 5 },
          { label: 'Severe (Delusional guilt, hopelessness/worthlessness)', gu: 'ગંભીર (દ્રઢ અપરાધભાવ અને નિરાશા)', score: 6 },
          { label: 'Extreme (Unshakable delusions of guilt; suicidal thoughts)', gu: 'અતિશય ગંભીર (આત્મહત્યાના વિચારો સાથે અપરાધભાવ)', score: 7 },
        ],
      },
      {
        q: 'G4. Tension (Overt physical manifestations of fear, anxiety, stiffness, tremor)',
        gu: 'શારીરિક અને માનસિક તણાવ',
        options: [
          { label: 'Absent', gu: 'ગેરહાજર', score: 1 },
          { label: 'Minimal', gu: 'ખૂબ હળવું', score: 2 },
          { label: 'Mild (Slight rigidity, occasional restlessness, fine tremor)', gu: 'હળવું (થોડી અકડામણ કે સળવળાટ)', score: 3 },
          { label: 'Moderate (Fidgety, obvious hand tremor, sweating)', gu: 'મધ્યમ (હાથ ધ્રુજવા, પરસેવો)', score: 4 },
          { label: 'Moderate severe (Pronounced shaking, profuse sweating)', gu: 'મધ્યમ-ગંભીર (તીવ્ર ધ્રુજારી અને પરસેવો)', score: 5 },
          { label: 'Severe (Constantly fidgeting, unable to sit still, hyperventilating)', gu: 'ગંભીર (બેસી ન શકે, શ્વાસ ઝડપી ચાલે)', score: 6 },
          { label: 'Extreme (Panic, rapid pacing, sustained conversation impossible)', gu: 'અતિશય ગંભીર (સતત આંટા મારે, વાત ન થઈ શકે)', score: 7 },
        ],
      },
      {
        q: 'G5. Mannerisms and Posturing (Unnatural, awkward, stilted, or bizarre movements/posture)',
        gu: 'વિચિત્ર અંગચેષ્ટાઓ કે મુદ્રાઓ',
        options: [
          { label: 'Absent', gu: 'ગેરહાજર', score: 1 },
          { label: 'Minimal', gu: 'ખૂબ હળવું', score: 2 },
          { label: 'Mild (Slight awkwardness or minor rigidity)', gu: 'હળવું (થોડી વિચિત્ર હલનચલન)', score: 3 },
          { label: 'Moderate (Notably awkward movements or brief unnatural posture)', gu: 'મધ્યમ (થોડો સમય વિચિત્ર મુદ્રામાં રહે)', score: 4 },
          { label: 'Moderate severe (Occasional bizarre rituals or contorted posture)', gu: 'મધ્યમ-ગંભીર (વિચિત્ર ચેષ્ટાઓ)', score: 5 },
          { label: 'Severe (Frequent bizarre rituals or sustained contorted posture)', gu: 'ગંભીર (વારંવાર વિચિત્ર મુદ્રાઓ)', score: 6 },
          { label: 'Extreme (Constant bizarre posture/rituals impairing function)', gu: 'અતિશય ગંભીર (સતત વિચિત્ર સ્થિતિ)', score: 7 },
        ],
      },
      {
        q: 'G6. Depression (Feelings of sadness, discouragement, helplessness, pessimism)',
        gu: 'ઉદાસીનતા / ડિપ્રેશન',
        options: [
          { label: 'Absent', gu: 'ગેરહાજર', score: 1 },
          { label: 'Minimal', gu: 'ખૂબ હળવું', score: 2 },
          { label: 'Mild (Expresses sadness only on questioning)', gu: 'હળવું (પૂછવા પર ઉદાસી જણાવે)', score: 3 },
          { label: 'Moderate (Distinct sadness, can usually be cheered up)', gu: 'મધ્યમ (સ્પષ્ટ ઉદાસી, સમજાવવાથી સારું લાગે)', score: 4 },
          { label: 'Moderate severe (Obvious sadness, retardation, poor sleep/appetite)', gu: 'મધ્યમ-ગંભીર (ઊંઘ-ભૂખ ઓછી, ધીમાપણું)', score: 5 },
          { label: 'Severe (Sustained misery, crying, hopelessness, self-neglect)', gu: 'ગંભીર (રડવું, નિરાશા, પોતાની સંભાળ ન રાખવી)', score: 6 },
          { label: 'Extreme (Nihilistic delusions, suicidal thoughts/action)', gu: 'અતિશય ગંભીર (આત્મહત્યાના વિચારો સાથે તીવ્ર ડિપ્રેશન)', score: 7 },
        ],
      },
      {
        q: 'G7. Motor Retardation (Slowing of movements and speech, reduced body tone)',
        gu: 'હલનચલન અને બોલવામાં અતિશય ધીમાપણું',
        options: [
          { label: 'Absent', gu: 'ગેરહાજર', score: 1 },
          { label: 'Minimal', gu: 'ખૂબ હળવું', score: 2 },
          { label: 'Mild (Slight diminution in rate of movements/speech)', gu: 'હળવું (થોડું ધીમું બોલવું/ચાલવું)', score: 3 },
          { label: 'Moderate (Clearly slow movements, long response latency)', gu: 'મધ્યમ (વિચારીને ખૂબ ધીમે જવાબ આપે)', score: 4 },
          { label: 'Moderate severe (Marked reduction; usually sitting/lying down)', gu: 'મધ્યમ-ગંભીર (મોટાભાગે બેસી કે સૂઈ રહે)', score: 5 },
          { label: 'Severe (Extremely slow, day spent sitting idly)', gu: 'ગંભીર (આખો દિવસ નિષ્ક્રિય બેસી રહે)', score: 6 },
          { label: 'Extreme (Almost completely immobile and unresponsive)', gu: 'અતિશય ગંભીર (સંપૂર્ણ સ્થિર)', score: 7 },
        ],
      },
      {
        q: 'G8. Uncooperativeness (Active refusal to comply with interviewer, staff, or family)',
        gu: 'અસહકારી વલણ',
        options: [
          { label: 'Absent', gu: 'ગેરહાજર', score: 1 },
          { label: 'Minimal', gu: 'ખૂબ હળવું', score: 2 },
          { label: 'Mild (Complies with resentment, impatience, or sarcasm)', gu: 'હળવું (અણગમા સાથે વાત માને)', score: 3 },
          { label: 'Moderate (Occasional outright refusal of social demands)', gu: 'મધ્યમ (ક્યારેક સ્પષ્ટ ના પાડી દે)', score: 4 },
          { label: 'Moderate severe (Frequently incompliant, defensive, irritable)', gu: 'મધ્યમ-ગંભીર (વારંવાર અસહકાર અને ચીડ)', score: 5 },
          { label: 'Severe (Highly uncooperative, negativistic, belligerent)', gu: 'ગંભીર (તપાસ પૂરી કરવા ન દે)', score: 6 },
          { label: 'Extreme (Active resistance in all areas, refuses hygiene/talk)', gu: 'અતિશય ગંભીર (કોઈની પણ વાત ન માને)', score: 7 },
        ],
      },
      {
        q: 'G9. Unusual Thought Content (Strange, fantastic, or bizarre ideas)',
        gu: 'અસામાન્ય કે વિચિત્ર વિચારો',
        options: [
          { label: 'Absent', gu: 'ગેરહાજર', score: 1 },
          { label: 'Minimal', gu: 'ખૂબ હળવું', score: 2 },
          { label: 'Mild (Somewhat peculiar or idiosyncratic thoughts)', gu: 'હળવું (થોડા વિચિત્ર વિચારો)', score: 3 },
          { label: 'Moderate (Ideas frequently distorted and occasionally bizarre)', gu: 'મધ્યમ (વિચિત્ર અને અતાર્કિક વાતો)', score: 4 },
          { label: 'Moderate severe (Many strange/fantastic or absurd thoughts)', gu: 'મધ્યમ-ગંભીર (અવાસ્તવિક અને અશક્ય વાતો)', score: 5 },
          { label: 'Severe (Many illogical/absurd ideas with bizarre quality)', gu: 'ગંભીર (તદ્દન વિચિત્ર ભ્રમણાઓ)', score: 6 },
          { label: 'Extreme (Replete with absurd, bizarre, grotesque ideas)', gu: 'અતિશય ગંભીર (સંપૂર્ણપણે વિચિત્ર વિચારો)', score: 7 },
        ],
      },
      {
        q: 'G10. Disorientation (Lack of awareness of person, place, and time)',
        gu: 'સમય, સ્થળ કે વ્યક્તિની ઓળખ ભૂલી જવી',
        options: [
          { label: 'Absent', gu: 'ગેરહાજર', score: 1 },
          { label: 'Minimal', gu: 'ખૂબ હળવું', score: 2 },
          { label: 'Mild (Adequate general orientation, minor specifics off)', gu: 'હળવું (તારીખ કે સરનામામાં થોડી ભૂલ)', score: 3 },
          { label: 'Moderate (Partial success recognizing persons, places, time)', gu: 'મધ્યમ (હોસ્પિટલ કે મહિનાનું નામ ભૂલી જાય)', score: 4 },
          { label: 'Moderate severe (Considerable failure in person, place, time)', gu: 'મધ્યમ-ગંભીર (ઘણા લોકો અને સમય ન ઓળખે)', score: 5 },
          { label: 'Severe (No knowledge of whereabouts, date off by >1 year)', gu: 'ગંભીર (ક્યાં છે તે ખબર નથી)', score: 6 },
          { label: 'Extreme (Completely disoriented even to familiar people)', gu: 'અતિશય ગંભીર (પરિવારજનોને પણ ન ઓળખે)', score: 7 },
        ],
      },
      {
        q: 'G11. Poor Attention (Failure in focused alertness, distractibility)',
        gu: 'ધ્યાન કેન્દ્રિત કરવામાં નિષ્ફળતા',
        options: [
          { label: 'Absent', gu: 'ગેરહાજર', score: 1 },
          { label: 'Minimal', gu: 'ખૂબ હળવું', score: 2 },
          { label: 'Mild (Occasional vulnerability to distraction)', gu: 'હળવું (ક્યારેક ધ્યાન ભટકી જાય)', score: 3 },
          { label: 'Moderate (Easily distracted, difficulty sustaining focus)', gu: 'મધ્યમ (સહેલાઈથી ધ્યાન ભટકી જાય)', score: 4 },
          { label: 'Moderate severe (Conversation seriously hampered by poor focus)', gu: 'મધ્યમ-ગંભીર (વાતચીતમાં ધ્યાન ન રહે)', score: 5 },
          { label: 'Severe (Attention harnessed for only brief moments)', gu: 'ગંભીર (થોડી ક્ષણો જ ધ્યાન આપી શકે)', score: 6 },
          { label: 'Extreme (So disrupted that brief conversation is impossible)', gu: 'અતિશય ગંભીર (બિલકુલ ધ્યાન ન આપી શકે)', score: 7 },
        ],
      },
      {
        q: 'G12. Lack of Judgment and Insight (Impaired awareness of psychiatric illness & need for treatment)',
        gu: 'નિર્ણયશક્તિ અને બીમારીની સમજનો અભાવ',
        options: [
          { label: 'Absent', gu: 'ગેરહાજર (સંપૂર્ણ સમજ છે)', score: 1 },
          { label: 'Minimal', gu: 'ખૂબ હળવું', score: 2 },
          { label: 'Mild (Recognizes disorder but underestimates seriousness)', gu: 'હળવું (બીમારી માને છે પણ ગંભીરતા નથી સમજતા)', score: 3 },
          { label: 'Moderate (Vague/shallow recognition; rationalizes treatment)', gu: 'મધ્યમ (માત્ર ઊંઘ/ચિંતાની દવા લેવા તૈયાર)', score: 4 },
          { label: 'Moderate severe (Acknowledges past but not present disorder)', gu: 'મધ્યમ-ગંભીર (અત્યારે કોઈ બીમારી નથી તેવું માને)', score: 5 },
          { label: 'Severe (Denies ever having had a psychiatric disorder)', gu: 'ગંભીર (માનસિક બીમારીનો સંપૂર્ણ ઇનકાર)', score: 6 },
          { label: 'Extreme (Emphatic denial; delusional view of hospitalization)', gu: 'અતિશય ગંભીર (સારવારને ષડયંત્ર માને)', score: 7 },
        ],
      },
      {
        q: 'G13. Disturbance of Volition (Ambivalence, indecision, impaired initiation/control)',
        gu: 'ઈચ્છાશક્તિ અને નિર્ણય લેવામાં અસમર્થતા',
        options: [
          { label: 'Absent', gu: 'ગેરહાજર', score: 1 },
          { label: 'Minimal', gu: 'ખૂબ હળવું', score: 2 },
          { label: 'Mild (Some indecisiveness in conversation/thinking)', gu: 'હળવું (થોડી અનિર્ણાયકતા)', score: 3 },
          { label: 'Moderate (Often ambivalent, clear difficulty deciding)', gu: 'મધ્યમ (નિર્ણય લેવામાં સ્પષ્ટ મુશ્કેલી)', score: 4 },
          { label: 'Moderate severe (Indecision impedes social/motor activities)', gu: 'મધ્યમ-ગંભીર (કામ શરૂ કરવામાં અટકી જાય)', score: 5 },
          { label: 'Severe (Interferes with dressing, grooming, speech)', gu: 'ગંભીર (કપડાં પહેરવા જેવા રોજિંદા કામમાં અટકે)', score: 6 },
          { label: 'Extreme (Almost complete failure of volition; immobility/mutism)', gu: 'અતિશય ગંભીર (સંપૂર્ણ નિષ્ક્રિયતા / મૌન)', score: 7 },
        ],
      },
      {
        q: 'G14. Poor Impulse Control (Sudden, unmodulated discharge of tension/emotions)',
        gu: 'આવેગ પર કાબૂ ન રહેવો (અચાનક ગુસ્સો/હુમલો)',
        options: [
          { label: 'Absent', gu: 'ગેરહાજર', score: 1 },
          { label: 'Minimal', gu: 'ખૂબ હળવું', score: 2 },
          { label: 'Mild (Easily angered/frustrated, rarely acts on impulse)', gu: 'હળવું (જલ્દી ગુસ્સે થાય પણ કાબૂ રાખે)', score: 3 },
          { label: 'Moderate (Verbally abusive/threatening with minimal provocation)', gu: 'મધ્યમ (નાની વાતમાં ગાળો કે ધમકી આપે)', score: 4 },
          { label: 'Moderate severe (Repeated verbal abuse, property damage, threats)', gu: 'મધ્યમ-ગંભીર (તોડફોડ અને હુમલાનો પ્રયાસ)', score: 5 },
          { label: 'Severe (Frequently impulsively aggressive, assaultive)', gu: 'ગંભીર (વારંવાર આક્રમક હુમલા કરે)', score: 6 },
          { label: 'Extreme (Homicidal/suicidal attacks; needs constant restraint)', gu: 'અતિશય ગંભીર (જીવલેણ હુમલાનું જોખમ)', score: 7 },
        ],
      },
      {
        q: 'G15. Preoccupation (Absorption with internally generated thoughts/autistic experiences)',
        gu: 'પોતાના જ આંતરિક વિચારોમાં ખોવાયેલા રહેવું',
        options: [
          { label: 'Absent', gu: 'ગેરહાજર', score: 1 },
          { label: 'Minimal', gu: 'ખૂબ હળવું', score: 2 },
          { label: 'Mild (Excessive involvement with personal needs/problems)', gu: 'હળવું (પોતાના જ વિચારોમાં રહે)', score: 3 },
          { label: 'Moderate (Occasionally self-absorbed, daydreaming)', gu: 'મધ્યમ (ક્યારેક ખોવાયેલો લાગે)', score: 4 },
          { label: 'Moderate severe (Vacant stare, muttering/talking to self)', gu: 'મધ્યમ-ગંભીર (એકીટશે જોવું, જાતે બબડવું)', score: 5 },
          { label: 'Severe (Frequently smiling, laughing, talking/shouting to self)', gu: 'ગંભીર (પોતાની જાત સાથે હસવું/બોલવું)', score: 6 },
          { label: 'Extreme (Constantly responding to hallucinations; unaware of others)', gu: 'અતિશય ગંભીર (બહારની દુનિયાનું ભાન જ ન રહે)', score: 7 },
        ],
      },
      {
        q: 'G16. Active Social Avoidance (Diminished social involvement due to fear, hostility, distrust)',
        gu: 'ડર કે શંકાને કારણે લોકોથી દૂર ભાગવું',
        options: [
          { label: 'Absent', gu: 'ગેરહાજર', score: 1 },
          { label: 'Minimal', gu: 'ખૂબ હળવું', score: 2 },
          { label: 'Mild (Ill at ease with others, prefers to be alone)', gu: 'હળવું (એકલા રહેવાનું પસંદ કરે)', score: 3 },
          { label: 'Moderate (Begrudgingly attends, terminates early due to fear/suspicion)', gu: 'મધ્યમ (ડર/શંકાને કારણે જલ્દી જતો રહે)', score: 4 },
          { label: 'Moderate severe (Fearfully/angrily keeps away from interactions)', gu: 'મધ્યમ-ગંભીર (લોકોને મળવાનું ટાળે)', score: 5 },
          { label: 'Severe (Participates in very few activities, breaks off contact)', gu: 'ગંભીર (ખૂબ જ ઓછો સંપર્ક રાખે)', score: 6 },
          { label: 'Extreme (Cannot be engaged; avoids all interactions completely)', gu: 'અતિશય ગંભીર (સંપૂર્ણપણે એકલો પુરાઈ રહે)', score: 7 },
        ],
      },
    ],
    interpretations: [
      { min: 30, max: 57, level: 'Borderline / Minimal Psychopathology', gu: 'સામાન્ય / નહિવત તીવ્રતા', color: 'emerald', advice: 'Minimal to borderline symptoms; maintenance pharmacotherapy & routine follow-up.' },
      { min: 58, max: 74, level: 'Mildly Ill', gu: 'હળવી તીવ્રતા', color: 'yellow', advice: 'Mild schizophrenia symptoms; outpatient antipsychotic optimization & psychoeducation.' },
      { min: 75, max: 94, level: 'Moderately Ill', gu: 'મધ્યમ તીવ્રતા', color: 'amber', advice: 'Moderate illness; verify medication adherence & family supervision.' },
      { min: 95, max: 115, level: 'Markedly Ill', gu: 'નોંધપાત્ર ગંભીર', color: 'orange', advice: 'Marked psychopathology; consider dose optimization or Clozapine workup.' },
      { min: 116, max: 210, level: 'Severely Ill', gu: 'અતિશય ગંભીર સાયકોસિસ', color: 'red', advice: 'Severe acute psychosis; strongly consider IPD admission.' },
    ],
  },
// ==========================================================================
  // NEW: MADRS (Montgomery-Åsberg Depression Rating Scale - 10 Items, 0-60)
  // ==========================================================================
  {
    id: 'madrs',
    code: 'MADRS-10',
    name: 'Montgomery-Åsberg Depression Rating Scale (MADRS)',
    guName: 'મોન્ટગોમરી-આસબર્ગ ડિપ્રેશન રેટિંગ સ્કેલ (MADRS)',
    category: 'Mood & Depression',
    guCategory: 'મૂડ અને ડિપ્રેશન',
    maxScore: 60,
    instruction:
      'Rate each of the 10 items from 0 to 6 based on clinical interview (0, 2, 4, 6 are defined anchor points; 1, 3, 5 are intermediate steps).',
    guInstruction:
      'ક્લિનિકલ ઇન્ટરવ્યૂ મુજબ નીચેના ૧૦ લક્ષણોને ૦ થી ૬ સુધી રેટ કરો.',
    items: [
      {
        q: '1. Apparent Sadness (Reflected in speech, facial expression, and posture)',
        gu: 'દેખીતી ઉદાસી (વાણી, ચહેરાના હાવભાવ અને મુદ્રા પરથી દેખાતી ઉદાસી)',
        options: [
          { label: '0 - No sadness', gu: 'કોઈ ઉદાસી નથી', score: 0 },
          { label: '1 - Slight / fleeting low spirits', gu: 'ખૂબ હળવી ઉદાસી', score: 1 },
          { label: '2 - Looks dispirited but brightens up without difficulty', gu: 'ઉદાસ દેખાય પણ સહેલાઈથી ખુશ થઈ જાય', score: 2 },
          { label: '3 - Between 2 and 4', gu: 'મધ્યમ-હળવી ઉદાસી', score: 3 },
          { label: '4 - Appears sad and unhappy most of the time', gu: 'મોટાભાગનો સમય ઉદાસ અને નાખુશ દેખાય', score: 4 },
          { label: '5 - Between 4 and 6', gu: 'તીવ્ર ઉદાસી', score: 5 },
          { label: '6 - Looks miserable all the time; extremely despondent', gu: 'હંમેશા અત્યંત દુઃખી અને નિરાશ દેખાય', score: 6 },
        ],
      },
      {
        q: '2. Reported Sadness (Subjective depressed mood, low spirits, hopelessness)',
        gu: 'દર્દી દ્વારા જણાવાયેલી ઉદાસી (મનમાં ઉદાસી અને નિરાશાની લાગણી)',
        options: [
          { label: '0 - Occasional sadness in keeping with circumstances', gu: 'પરિસ્થિતિ મુજબ ક્યારેક ઉદાસી', score: 0 },
          { label: '1 - Slight subjective low mood', gu: 'ખૂબ હળવી ઉદાસી', score: 1 },
          { label: '2 - Sad or low but brightens up without difficulty', gu: 'ઉદાસ રહે પણ સહેલાઈથી સારું થઈ જાય', score: 2 },
          { label: '3 - Between 2 and 4', gu: 'મધ્યમ-હળવી ઉદાસી', score: 3 },
          { label: '4 - Pervasive sadness/gloominess; still influenced by circumstances', gu: 'સતત ઉદાસી, પણ સારા પ્રસંગે થોડો ફેર પડે', score: 4 },
          { label: '5 - Between 4 and 6', gu: 'તીવ્ર નિરાશા', score: 5 },
          { label: '6 - Continuous or unvarying sadness, misery, or despondency', gu: 'સતત અને અવિરત ઉદાસી અને હતાશા', score: 6 },
        ],
      },
      {
        q: '3. Inner Tension (Ill-defined discomfort, edginess, inner turmoil, dread/panic)',
        gu: 'આંતરિક તણાવ અને ગભરામણ',
        options: [
          { label: '0 - Placid; only fleeting inner tension', gu: 'શાંત, કોઈ તણાવ નથી', score: 0 },
          { label: '1 - Minimal edginess', gu: 'ખૂબ હળવી અકળામણ', score: 1 },
          { label: '2 - Occasional feelings of edginess and ill-defined discomfort', gu: 'ક્યારેક અકળામણ અને બેચેની લાગવી', score: 2 },
          { label: '3 - Between 2 and 4', gu: 'મધ્યમ તણાવ', score: 3 },
          { label: '4 - Continuous inner tension or intermittent panic', gu: 'સતત આંતરિક તણાવ કે ક્યારેક ગભરાટ', score: 4 },
          { label: '5 - Between 4 and 6', gu: 'તીવ્ર ગભરાટ', score: 5 },
          { label: '6 - Unrelenting dread or anguish; overwhelming panic', gu: 'અસહ્ય ભય, પીડા અને તીવ્ર ગભરાટ', score: 6 },
        ],
      },
      {
        q: '4. Reduced Sleep (Reduced duration or depth of sleep compared to normal)',
        gu: 'ઊંઘમાં ઘટાડો',
        options: [
          { label: '0 - Sleeps as normal', gu: 'સામાન્ય ઊંઘ આવે છે', score: 0 },
          { label: '1 - Minimal sleep disturbance', gu: 'ખૂબ હળવી તકલીફ', score: 1 },
          { label: '2 - Slight difficulty dropping off or slightly reduced/light sleep', gu: 'ઊંઘ આવવામાં થોડી વાર લાગે કે હળવી ઊંઘ આવે', score: 2 },
          { label: '3 - Between 2 and 4', gu: 'મધ્યમ અનિદ્રા', score: 3 },
          { label: '4 - Sleep reduced or broken by at least 2 hours', gu: 'ઊંઘમાં ઓછામાં ઓછા ૨ કલાકનો ઘટાડો કે તૂટક ઊંઘ', score: 4 },
          { label: '5 - Between 4 and 6', gu: 'તીવ્ર અનિદ્રા', score: 5 },
          { label: '6 - Less than 2 or 3 hours sleep total', gu: 'આખી રાતમાં કુલ ૨-૩ કલાકથી પણ ઓછી ઊંઘ', score: 6 },
        ],
      },
      {
        q: '5. Reduced Appetite (Loss of desire for food or need to force oneself to eat)',
        gu: 'ભૂખમાં ઘટાડો',
        options: [
          { label: '0 - Normal or increased appetite', gu: 'સામાન્ય કે વધુ ભૂખ લાગે છે', score: 0 },
          { label: '1 - Minimal decrease in appetite', gu: 'ખૂબ હળવો ઘટાડો', score: 1 },
          { label: '2 - Slightly reduced appetite', gu: 'ભૂખ થોડી ઓછી લાગે છે', score: 2 },
          { label: '3 - Between 2 and 4', gu: 'મધ્યમ ઘટાડો', score: 3 },
          { label: '4 - No appetite; food is tasteless', gu: 'બિલકુલ ભૂખ નથી લાગતી, ખોરાક સ્વાદહીન લાગે છે', score: 4 },
          { label: '5 - Between 4 and 6', gu: 'તીવ્ર અરુચિ', score: 5 },
          { label: '6 - Needs persuasion to eat at all', gu: 'ખવડાવવા માટે ખૂબ આગ્રહ કરવો પડે છે', score: 6 },
        ],
      },
      {
        q: '6. Concentration Difficulties (Difficulties collecting thoughts, reading, conversing)',
        gu: 'ધ્યાન કેન્દ્રિત કરવામાં મુશ્કેલી',
        options: [
          { label: '0 - No difficulties in concentrating', gu: 'ધ્યાન કેન્દ્રિત કરવામાં કોઈ તકલીફ નથી', score: 0 },
          { label: '1 - Minimal distractibility', gu: 'ખૂબ હળવી તકલીફ', score: 1 },
          { label: '2 - Occasional difficulties in collecting thoughts', gu: 'ક્યારેક વિચારો એકત્ર કરવામાં તકલીફ પડે', score: 2 },
          { label: '3 - Between 2 and 4', gu: 'મધ્યમ તકલીફ', score: 3 },
          { label: '4 - Difficulties reducing ability to read or hold conversation', gu: 'વાંચવામાં કે વાતચીત ટકાવી રાખવામાં મુશ્કેલી પડે', score: 4 },
          { label: '5 - Between 4 and 6', gu: 'તીવ્ર તકલીફ', score: 5 },
          { label: '6 - Unable to read or converse without great difficulty', gu: 'ખૂબ જ મુશ્કેલી વગર વાંચી કે વાત કરી ન શકે', score: 6 },
        ],
      },
      {
        q: '7. Lassitude (Difficulty getting started or slowness in initiating routine activities)',
        gu: 'સુસ્તી અને કામ શરૂ કરવામાં આળસ/મુશ્કેલી',
        options: [
          { label: '0 - Hardly any difficulty getting started; no sluggishness', gu: 'કામ શરૂ કરવામાં કોઈ તકલીફ નથી', score: 0 },
          { label: '1 - Minimal sluggishness', gu: 'ખૂબ હળવી સુસ્તી', score: 1 },
          { label: '2 - Difficulties in starting activities', gu: 'કામ શરૂ કરવામાં મુશ્કેલી પડે છે', score: 2 },
          { label: '3 - Between 2 and 4', gu: 'મધ્યમ સુસ્તી', score: 3 },
          { label: '4 - Difficulties starting simple routine activities; done with effort', gu: 'રોજિંદા સામાન્ય કામ પણ પરાણે કરવા પડે છે', score: 4 },
          { label: '5 - Between 4 and 6', gu: 'તીવ્ર નિષ્ક્રિયતા', score: 5 },
          { label: '6 - Complete lassitude; unable to do anything without help', gu: 'સંપૂર્ણ સુસ્તી, મદદ વગર કશું જ ન કરી શકે', score: 6 },
        ],
      },
      {
        q: '8. Inability to Feel (Reduced interest in surroundings or ability to feel emotion)',
        gu: 'લાગણીઓ અનુભવવામાં અસમર્થતા / રસનો અભાવ',
        options: [
          { label: '0 - Normal interest in surroundings and other people', gu: 'આસપાસની બાબતો અને લોકોમાં સામાન્ય રસ', score: 0 },
          { label: '1 - Minimal reduction in enjoyment', gu: 'ખૂબ હળવો ઘટાડો', score: 1 },
          { label: '2 - Reduced ability to enjoy usual interests', gu: 'રોજિંદા શોખમાં આનંદ ઓછો આવે છે', score: 2 },
          { label: '3 - Between 2 and 4', gu: 'મધ્યમ રસનો અભાવ', score: 3 },
          { label: '4 - Loss of interest in surroundings; loss of feelings for friends', gu: 'મિત્રો અને આસપાસની દુનિયા પ્રત્યે લાગણી ઓછી થઈ જવી', score: 4 },
          { label: '5 - Between 4 and 6', gu: 'તીવ્ર ભાવશૂન્યતા', score: 5 },
          { label: '6 - Emotionally paralyzed; failure to feel for close relatives', gu: 'લાગણીશૂન્ય થઈ જવું, નજીકના સગા પ્રત્યે પણ કોઈ ભાવ નહીં', score: 6 },
        ],
      },
      {
        q: '9. Pessimistic Thoughts (Guilt, inferiority, self-reproach, remorse, ruin)',
        gu: 'નિરાશાવાદી વિચારો (અપરાધભાવ, લઘુતાગ્રંથિ, બરબાદીના વિચારો)',
        options: [
          { label: '0 - No pessimistic thoughts', gu: 'કોઈ નિરાશાવાદી વિચાર નથી', score: 0 },
          { label: '1 - Minimal self-doubt', gu: 'ખૂબ હળવી શંકા', score: 1 },
          { label: '2 - Fluctuating ideas of failure, self-reproach, self-depreciation', gu: 'ક્યારેક નિષ્ફળતા અને પોતાની જાતને દોષ દેવાના વિચારો', score: 2 },
          { label: '3 - Between 2 and 4', gu: 'મધ્યમ નિરાશાવાદી વિચારો', score: 3 },
          { label: '4 - Persistent self-accusations; increasingly pessimistic about future', gu: 'સતત આત્મ-દોષારોપણ અને ભવિષ્ય પ્રત્યે નિરાશા', score: 4 },
          { label: '5 - Between 4 and 6', gu: 'તીવ્ર અપરાધભાવ', score: 5 },
          { label: '6 - Delusions of ruin, remorse, or unshakable self-accusations', gu: 'સર્વનાશ અને અક્ષમ્ય પાપનો દ્રઢ ભ્રમ', score: 6 },
        ],
      },
      {
        q: '10. Suicidal Thoughts (Feeling life is not worth living, death wishes, plans)',
        gu: 'આત્મહત્યાના વિચારો',
        options: [
          { label: '0 - Enjoys life or takes it as it comes', gu: 'જીવન સામાન્ય રીતે જીવે છે', score: 0 },
          { label: '1 - Minimal weariness', gu: 'ખૂબ હળવો કંટાળો', score: 1 },
          { label: '2 - Weary of life; only fleeting suicidal thoughts', gu: 'જીવનથી કંટાળો, ક્યારેક ક્ષણિક મરવાના વિચાર આવે', score: 2 },
          { label: '3 - Between 2 and 4', gu: 'મધ્યમ જોખમ', score: 3 },
          { label: '4 - Probably better off dead; suicidal thoughts common without plans', gu: 'મરી જવું સારું તેવા વિચારો વારંવાર આવે (યોજના વગર)', score: 4 },
          { label: '5 - Between 4 and 6', gu: 'ઉચ્ચ જોખમ', score: 5 },
          { label: '6 - Explicit plans for suicide; active preparations', gu: 'આત્મહત્યાની સ્પષ્ટ યોજના અને તૈયારી', score: 6 },
        ],
      },
    ],
    interpretations: [
      { min: 0, max: 6, level: 'Normal / Symptom Absent (0–6)', gu: 'સામાન્ય / કાબૂમાં', color: 'emerald', advice: 'Within normal range / remission.' },
      { min: 7, max: 19, level: 'Mild Depression (7–19)', gu: 'હળવું ડિપ્રેશન', color: 'yellow', advice: 'Mild depressive symptoms; psychoeducation, CBT & regular follow-up.' },
      { min: 20, max: 34, level: 'Moderate Depression (20–34)', gu: 'મધ્યમ ડિપ્રેશન', color: 'amber', advice: 'Moderate depression; initiate/optimize antidepressant + psychotherapy.' },
      { min: 35, max: 60, level: 'Severe Depression (>34)', gu: 'ગંભીર ડિપ્રેશન', color: 'red', advice: 'Severe depression; assess suicide risk (Item 10) & consider IPD / ECT.' },
    ],
  },

  // ==========================================================================
  // NEW: HMSE (Hindi Mini-Mental State Examination - Tiwari et al., 30 Points)
  // ==========================================================================
  {
    id: 'hmse',
    code: 'HMSE-30',
    name: 'Hindi Mini-Mental State Examination (HMSE)',
    guName: 'હિન્દી સંક્ષિપ્ત માનસિક અવસ્થા પરીક્ષા (HMSE-30)',
    category: 'Cognition & Dementia',
    guCategory: 'યાદશક્તિ અને ડિમેન્શિયા',
    maxScore: 30,
    instruction:
      'Indian validated Hindi MMSE (Tiwari et al.). Cutoff ≤ 23 indicates cognitive impairment. Higher score = better cognition.',
    guInstruction:
      'ભારતીય વસ્તી માટે પ્રમાણિત હિન્દી MMSE. ૨૩ કે તેથી ઓછો સ્કોર યાદશક્તિની નબળાઈ દર્શાવે છે.',
    items: [
      {
        q: '1. अवस्थिति, भिज्ञता - समय (Orientation to Time: साल, मौसम, महीना, तारीख, दिन - 5 pts)',
        gu: 'સમયનું ભાન (વર્ષ, ઋતુ, મહિનો, તારીખ, વાર)',
        options: [0, 1, 2, 3, 4, 5].map((n) => ({ label: `${n} / 5 सही`, gu: `૫ માંથી ${n} સાચા`, score: n })),
      },
      {
        q: '2. अवस्थिति, भिज्ञता - स्थान (Orientation to Place: जगह, अस्पताल/मोहल्ला, राज्य, देश, शहर/जिला - 5 pts)',
        gu: 'સ્થળનું ભાન (જગ્યા, હોસ્પિટલ/મહોલ્લો, રાજ્ય, દેશ, શહેર/જિલ્લો)',
        options: [0, 1, 2, 3, 4, 5].map((n) => ({ label: `${n} / 5 सही`, gu: `૫ માંથી ${n} સાચા`, score: n })),
      },
      {
        q: '3. पंजीयन (Registration: आम, कुर्सी, सिक्का - 3 pts)',
        gu: 'નોંધણી (૩ શબ્દો તરત બોલી બતાવવા: આમ/કેરી, ખુરશી, સિક્કો)',
        options: [0, 1, 2, 3].map((n) => ({ label: `${n} / 3 सही`, gu: `૩ માંથી ${n} બોલ્યા`, score: n })),
      },
      {
        q: '4. ध्यान एवं परिकलन (Attention & Calculation: 100 में से 7 घटाएं या "जलकमल" उल्टा बोलें - 5 pts)',
        gu: 'ધ્યાન અને ગણતરી (૧૦૦ માંથી ૭ બાદ કરવા: ૯૩, ૮૬, ૭૯, ૭૨, ૬૫)',
        options: [0, 1, 2, 3, 4, 5].map((n) => ({ label: `${n} / 5 सही`, gu: `૫ માંથી ${n} સાચા`, score: n })),
      },
      {
        q: '5. प्रत्याह्वान (Recall: पहले बताए गए 3 शब्द - आम, कुर्सी, सिक्का - 3 pts)',
        gu: 'થોડીવાર પછી ૩ શબ્દો ફરી યાદ કરીને કહેવા',
        options: [0, 1, 2, 3].map((n) => ({ label: `${n} / 3 सही`, gu: `૩ માંથી ${n} યાદ આવ્યા`, score: n })),
      },
      {
        q: '6. नामकरण (Naming: कलाई घड़ी और पेन्सिल/पेन दिखाकर पूछें - 2 pts)',
        gu: 'વસ્તુઓની ઓળખ (હાથઘડિયાળ અને પેન/પેન્સિલ ઓળખવી)',
        options: [0, 1, 2].map((n) => ({ label: `${n} / 2 सही`, gu: `૨ માંથી ${n} ઓળખ્યા`, score: n })),
      },
      {
        q: '7. पुनरावृत्ति (Repetition: "कोई अगर मगर नहीं" दोहराएं - 1 pt)',
        gu: 'વાક્યનું પુનરાવર્તન ("કોઈ અગર મગર નહીં" બોલવું)',
        options: [
          { label: '0 - गलत (Incorrect)', gu: 'ખોટું', score: 0 },
          { label: '1 - सही (Correct)', gu: 'સાચું', score: 1 },
        ],
      },
      {
        q: '8. आदेश पालन (3-Stage Command: दाहिने हाथ में लें, आधा मोड़ें, फर्श पर रखें - 3 pts)',
        gu: '૩ તબક્કાના આદેશનું પાલન (જમણા હાથમાં લો, અડધો વાળો, જમીન પર મૂકો)',
        options: [0, 1, 2, 3].map((n) => ({ label: `${n} / 3 सही`, gu: `૩ માંથી ${n} સૂચના પાળી`, score: n })),
      },
      {
        q: '9. पढ़ना (Reading: "अपनी आँखें बन्द करें" पढ़कर करें - 1 pt)',
        gu: 'વાંચીને અમલ કરવો ("તમારી આંખો બંધ કરો")',
        options: [
          { label: '0 - गलत (Incorrect)', gu: 'ખોટું', score: 0 },
          { label: '1 - सही (Correct)', gu: 'સાચું', score: 1 },
        ],
      },
      {
        q: '10. लिखना (Writing: संज्ञा, क्रिया एवं विशेषण वाला एक पूर्ण वाक्य लिखें - 1 pt)',
        gu: 'કોઈ એક સંપૂર્ણ અર્થપૂર્ણ વાક્ય લખવું',
        options: [
          { label: '0 - गलत (Incorrect)', gu: 'ખોટું', score: 0 },
          { label: '1 - सही (Correct)', gu: 'સાચું', score: 1 },
        ],
      },
      {
        q: '11. नकल करना (Copying: दिए गए चित्र की हूबहू नकल बनाएं - 1 pt)',
        gu: 'આપેલ આકૃતિની નકલ કરવી',
        options: [
          { label: '0 - गलत (Incorrect)', gu: 'ખોટું', score: 0 },
          { label: '1 - सही (Correct)', gu: 'સાચું', score: 1 },
        ],
      },
    ],
    interpretations: [
      { min: 24, max: 30, level: 'Normal Cognition (>23)', gu: 'સામાન્ય યાદશક્તિ', color: 'emerald', advice: 'No cognitive impairment on HMSE.' },
      { min: 18, max: 23, level: 'Mild Cognitive Impairment (≤23)', gu: 'હળવી યાદશક્તિની નબળાઈ', color: 'amber', advice: 'At or below cutoff (≤23); evaluate reversible causes (B12, TSH, depression).' },
      { min: 10, max: 17, level: 'Moderate Cognitive Impairment (10–17)', gu: 'મધ્યમ ડિમેન્શિયા', color: 'orange', advice: 'Moderate dementia; consider cognitive enhancers & caregiver counseling.' },
      { min: 0, max: 9, level: 'Severe Cognitive Impairment (<10)', gu: 'ગંભીર ડિમેન્શિયા', color: 'red', advice: 'Severe dementia; safety supervision & ADL support.' },
    ],
  },
// ==========================================================================
  // HAM-D 17 (Hamilton Depression Rating Scale - 17 Items)
  // ==========================================================================
  {
    id: 'hamd17',
    code: 'HAM-D 17',
    name: 'Hamilton Depression Rating Scale (17-Item)',
    guName: 'હેમિલ્ટન ડિપ્રેશન રેટિંગ સ્કેલ-૧૭',
    category: 'Mood & Depression',
    guCategory: 'મૂડ અને ડિપ્રેશન',
    maxScore: 52,
    instruction:
      'Clinician-rated based on structured interview for depressive symptoms over the past week.',
    guInstruction:
      'છેલ્લા એક અઠવાડિયાના ડિપ્રેશનના લક્ષણો મુજબ ડોક્ટર દ્વારા રેટિંગ આપવું.',
    items: [
      {
        q: '1. Depressed Mood (sadness, hopeless, helpless, worthless)',
        gu: 'ઉદાસ મૂડ (દુઃખ, નિરાશા, લાચારી, નકામા હોવાની લાગણી)',
        options: [
          { label: 'Absent', gu: 'ગેરહાજર', score: 0 },
          { label: 'Indicated only on questioning', gu: 'માત્ર પૂછવા પર જ જણાવે', score: 1 },
          { label: 'Spontaneously reported verbally', gu: 'જાતે જ વાતચીતમાં ઉદાસી વ્યક્ત કરે', score: 2 },
          {
            label: 'Communicated non-verbally (facial expression, posture, voice, weeping)',
            gu: 'ચહેરાના હાવભાવ, અવાજ કે રડવા દ્વારા દેખાય',
            score: 3,
          },
          {
            label: 'Virtually only these feeling states reported spontaneously',
            gu: 'સતત અને માત્ર ઉદાસી/નિરાશાની જ વાતો કરે',
            score: 4,
          },
        ],
      },
      {
        q: '2. Feelings of Guilt',
        gu: 'અપરાધભાવ (પોતાની જાતને દોષી માનવી)',
        options: [
          { label: 'Absent', gu: 'ગેરહાજર', score: 0 },
          {
            label: 'Self-reproach, feels he/she has let people down',
            gu: 'પોતાની જાતને ઠપકો આપે, લોકોને નિરાશ કર્યાનું લાગે',
            score: 1,
          },
          {
            label: 'Ideas of guilt or rumination over past errors/sinful deeds',
            gu: 'જૂની ભૂલો કે પાપ વિશે સતત વિચાર્યા કરે',
            score: 2,
          },
          {
            label: 'Present illness is a punishment; delusions of guilt',
            gu: 'હાલની બીમારી પાપની સજા છે તેવો દ્રઢ ભ્રમ',
            score: 3,
          },
          {
            label: 'Hears accusatory/denunciatory voices or threatening hallucinations',
            gu: 'દોષ આપતા અવાજો સંભળાવા કે ભયાનક દ્રશ્યો દેખાવા',
            score: 4,
          },
        ],
      },
      {
        q: '3. Suicide',
        gu: 'આત્મહત્યાના વિચારો કે પ્રયાસ',
        options: [
          { label: 'Absent', gu: 'ગેરહાજર', score: 0 },
          { label: 'Feels life is not worth living', gu: 'જીવન જીવવા જેવું નથી તેવું લાગે', score: 1 },
          {
            label: 'Wishes he/she were dead or thoughts of possible death to self',
            gu: 'મૃત્યુની ઈચ્છા થાય કે મરવાના વિચારો આવે',
            score: 2,
          },
          { label: 'Ideas or gestures of suicide', gu: 'આત્મહત્યાના વિચારો કે ઈશારા/તૈયારી કરે', score: 3 },
          {
            label: 'Attempts at suicide (any serious attempt rates 4)',
            gu: 'આત્મહત્યાનો પ્રયાસ કર્યો હોય',
            score: 4,
          },
        ],
      },
      {
        q: '4. Insomnia: Early in the Night (Initial)',
        gu: 'રાત્રે શરૂઆતમાં ઊંઘ ન આવવી',
        options: [
          { label: 'No difficulty falling asleep', gu: 'ઊંઘ આવવામાં કોઈ તકલીફ નથી', score: 0 },
          {
            label: 'Occasional difficulty falling asleep (> 1/2 hour)',
            gu: 'ક્યારેક ઊંઘ આવવામાં અડધો કલાકથી વધુ સમય લાગે',
            score: 1,
          },
          { label: 'Nightly difficulty falling asleep', gu: 'દરરોજ રાત્રે ઊંઘ આવવામાં મુશ્કેલી પડે', score: 2 },
        ],
      },
      {
        q: '5. Insomnia: Middle of the Night',
        gu: 'મધ્યરાત્રિએ ઊંઘ ઉડી જવી',
        options: [
          { label: 'No difficulty', gu: 'કોઈ તકલીફ નથી', score: 0 },
          {
            label: 'Restless and disturbed during the night',
            gu: 'રાત્રે બેચેની રહે અને ઊંઘમાં ખલેલ પડે',
            score: 1,
          },
          {
            label: 'Waking during night; getting out of bed (except voiding)',
            gu: 'રાત્રે જાગી જવું અને પથારીમાંથી ઊભા થઈ જવું',
            score: 2,
          },
        ],
      },
      {
        q: '6. Insomnia: Early Hours of the Morning (Terminal)',
        gu: 'વહેલી સવારે ઊંઘ ઉડી જવી',
        options: [
          { label: 'No difficulty', gu: 'કોઈ તકલીફ નથી', score: 0 },
          {
            label: 'Waking in early hours but goes back to sleep',
            gu: 'વહેલી સવારે જાગી જાય પણ ફરી ઊંઘ આવી જાય',
            score: 1,
          },
          {
            label: 'Unable to fall asleep again if gets out of bed',
            gu: 'વહેલી સવારે જાગ્યા પછી ફરી બિલકુલ ઊંઘ ન આવે',
            score: 2,
          },
        ],
      },
      {
        q: '7. Work and Activities',
        gu: 'કામકાજ અને પ્રવૃત્તિઓ',
        options: [
          { label: 'No difficulty', gu: 'કોઈ તકલીફ નથી', score: 0 },
          {
            label: 'Thoughts/feelings of incapacity, fatigue or weakness',
            gu: 'કામમાં નબળાઈ, થાક કે અસમર્થતાનો અહેસાસ',
            score: 1,
          },
          {
            label: 'Loss of interest in activity/hobbies/work; has to push self',
            gu: 'કામ કે શોખમાં રસ ઘટી જવો, પરાણે કામ કરવું પડે',
            score: 2,
          },
          {
            label: 'Decrease in actual time spent or productivity (< 3 hrs/day)',
            gu: 'કામના સમય અને ઉત્પાદકતામાં સ્પષ્ટ ઘટાડો (< ૩ કલાક/દિવસ)',
            score: 3,
          },
          {
            label: 'Stopped working because of present illness / fails routine chores',
            gu: 'બીમારીને કારણે કામ સંપૂર્ણ બંધ કરી દીધું છે',
            score: 4,
          },
        ],
      },
      {
        q: '8. Retardation (slowness of thought & speech, decreased motor activity)',
        gu: 'માનસિક અને શારીરિક ધીમાપણું',
        options: [
          { label: 'Normal speech and thought', gu: 'સામાન્ય વાણી અને વિચાર', score: 0 },
          { label: 'Slight retardation during interview', gu: 'વાતચીત દરમિયાન થોડું ધીમાપણું', score: 1 },
          { label: 'Obvious retardation during interview', gu: 'સ્પષ્ટ રીતે ધીમે બોલવું અને વિચારવું', score: 2 },
          { label: 'Interview difficult', gu: 'ખૂબ ધીમાપણાને કારણે વાતચીત કરવી મુશ્કેલ', score: 3 },
          { label: 'Complete stupor', gu: 'સંપૂર્ણ સ્તબ્ધતા (Stupor)', score: 4 },
        ],
      },
      {
        q: '9. Agitation',
        gu: 'બેચેની અને અકળામણ',
        options: [
          { label: 'None', gu: 'નથી', score: 0 },
          { label: 'Fidgetiness', gu: 'હળવી અસ્વસ્થતા / સળવળાટ', score: 1 },
          { label: 'Playing with hands, hair, etc.', gu: 'હાથ કે વાળ સાથે રમ્યા કરવું', score: 2 },
          { label: 'Moving about, cannot sit still', gu: 'એક જગ્યાએ શાંતિથી બેસી ન શકવું', score: 3 },
          {
            label: 'Hand wringing, nail biting, hair-pulling, biting lips',
            gu: 'હાથ મસળવા, નખ કરડવા, વાળ ખેંચવા કે હોઠ કરડવા',
            score: 4,
          },
        ],
      },
      {
        q: '10. Anxiety Psychic',
        gu: 'માનસિક ચિંતા',
        options: [
          { label: 'No difficulty', gu: 'કોઈ તકલીફ નથી', score: 0 },
          { label: 'Subjective tension and irritability', gu: 'અંદરથી તણાવ અને ચીડિયાપણું લાગવું', score: 1 },
          { label: 'Worrying about minor matters', gu: 'નાની-નાની બાબતોમાં ચિંતા કરવી', score: 2 },
          {
            label: 'Apprehensive attitude apparent in face or speech',
            gu: 'ચહેરા અને વાણી પર સ્પષ્ટ ડર અને ચિંતા દેખાય',
            score: 3,
          },
          { label: 'Fears expressed without questioning', gu: 'પૂછ્યા વિના જ પોતાના ડર અને ગભરાટ વ્યક્ત કરે', score: 4 },
        ],
      },
      {
        q: '11. Anxiety Somatic (GI dry mouth/indigestion, CV palpitations, respiratory, sweating)',
        gu: 'ચિંતાના શારીરિક લક્ષણો (ગભરામણ, ધબકારા, પરસેવો, મોં સુકાવું)',
        options: [
          { label: 'Absent', gu: 'ગેરહાજર', score: 0 },
          { label: 'Mild', gu: 'હળવું', score: 1 },
          { label: 'Moderate', gu: 'મધ્યમ', score: 2 },
          { label: 'Severe', gu: 'ગંભીર', score: 3 },
          { label: 'Incapacitating', gu: 'અસહ્ય / કામકાજ અટકાવી દે તેવું', score: 4 },
        ],
      },
      {
        q: '12. Somatic Symptoms Gastro-Intestinal',
        gu: 'પાચનતંત્ર સંબંધિત લક્ષણો (ભૂખ ન લાગવી, પેટ ભારે લાગવું)',
        options: [
          { label: 'None', gu: 'નથી', score: 0 },
          {
            label: 'Loss of appetite but eating without encouragement; heavy abdomen',
            gu: 'ભૂખ ઓછી લાગે પણ કહેવા વગર જમી લે છે',
            score: 1,
          },
          {
            label: 'Difficulty eating without urging; requires laxatives/GI meds',
            gu: 'આગ્રહ કર્યા વિના જમતા નથી; કબજિયાત/પેટની દવા લેવી પડે',
            score: 2,
          },
        ],
      },
      {
        q: '13. General Somatic Symptoms (heaviness in limbs/back/head, fatigability)',
        gu: 'સામાન્ય શારીરિક લક્ષણો (હાથ-પગ કે માથું ભારે લાગવું, થાક)',
        options: [
          { label: 'None', gu: 'નથી', score: 0 },
          {
            label: 'Heaviness in limbs/back/head; backaches, headaches, fatigability',
            gu: 'હાથ-પગ/માથું ભારે લાગવું, કમર/માથાનો દુખાવો, થાક',
            score: 1,
          },
          { label: 'Any clear-cut symptom rates 2', gu: 'સ્પષ્ટ અને તીવ્ર શારીરિક થાક કે દુખાવો', score: 2 },
        ],
      },
      {
        q: '14. Genital Symptoms (loss of libido, menstrual disturbances)',
        gu: 'જાતીય ઈચ્છામાં ઘટાડો અથવા માસિક સંબંધિત તકલીફ',
        options: [
          { label: 'Absent', gu: 'ગેરહાજર', score: 0 },
          { label: 'Mild', gu: 'હળવું', score: 1 },
          { label: 'Severe', gu: 'ગંભીર', score: 2 },
        ],
      },
      {
        q: '15. Hypochondriasis',
        gu: 'શારીરિક બીમારીનો વહેમ',
        options: [
          { label: 'Not present', gu: 'નથી', score: 0 },
          { label: 'Self-absorption (bodily)', gu: 'શરીર પ્રત્યે વધુ પડતું ધ્યાન આપવું', score: 1 },
          { label: 'Preoccupation with health', gu: 'તબિયતની સતત ચિંતા કર્યા કરવી', score: 2 },
          {
            label: 'Frequent complaints, requests for help, etc.',
            gu: 'વારંવાર શારીરિક ફરિયાદો કરવી અને મદદ માંગવી',
            score: 3,
          },
          { label: 'Hypochondriacal delusions', gu: 'ગંભીર શારીરિક બીમારી હોવાનો દ્રઢ ભ્રમ', score: 4 },
        ],
      },
      {
        q: '16. Loss of Weight',
        gu: 'વજનમાં ઘટાડો',
        options: [
          { label: 'No weight loss (< 1 lb/week)', gu: 'વજનમાં ઘટાડો નથી', score: 0 },
          {
            label: 'Probable weight loss associated with present illness (> 1 lb/wk)',
            gu: 'બીમારીને કારણે સંભવિત વજન ઘટાડો',
            score: 1,
          },
          { label: 'Definite weight loss (> 2 lb/week)', gu: 'ચોક્કસ અને નોંધપાત્ર વજન ઘટાડો', score: 2 },
        ],
      },
      {
        q: '17. Insight',
        gu: 'બીમારીની સમજ (Insight)',
        options: [
          { label: 'Acknowledges being depressed and ill', gu: 'પોતે ઉદાસ અને બીમાર હોવાનું સ્વીકારે છે', score: 0 },
          {
            label: 'Acknowledges illness but attributes to bad food, climate, overwork, virus',
            gu: 'બીમારી સ્વીકારે છે પણ ખોરાક/વાતાવરણ/થાકને કારણ માને છે',
            score: 1,
          },
          { label: 'Denies being ill at all', gu: 'પોતે બીમાર છે તે વાતનો સંપૂર્ણ ઇનકાર કરે છે', score: 2 },
        ],
      },
    ],
    interpretations: [
      { min: 0, max: 7, level: 'Normal / Clinical Remission', gu: 'સામાન્ય / કાબૂમાં', color: 'emerald', advice: 'Within normal range / clinical remission.' },
      { min: 8, max: 13, level: 'Mild Depression', gu: 'હળવું ડિપ્રેશન', color: 'yellow', advice: 'Mild depressive symptoms; psychotherapy / close follow-up.' },
      { min: 14, max: 18, level: 'Moderate Depression', gu: 'મધ્યમ ડિપ્રેશન', color: 'amber', advice: 'Moderate depression; initiate or optimize antidepressant + CBT.' },
      { min: 19, max: 22, level: 'Severe Depression', gu: 'ગંભીર ડિપ્રેશન', color: 'orange', advice: 'Severe depression; active pharmacotherapy & suicide risk monitoring.' },
      { min: 23, max: 52, level: 'Very Severe Depression', gu: 'અતિશય ગંભીર ડિપ્રેશન', color: 'red', advice: 'Very severe melancholic depression; evaluate for IPD / ECT.' },
    ],
  },

  // ==========================================================================
  // HAM-A (Hamilton Anxiety Rating Scale - 14 Items)
  // ==========================================================================
  {
    id: 'hama',
    code: 'HAM-A',
    name: 'Hamilton Anxiety Rating Scale (14-Item)',
    guName: 'હેમિલ્ટન ચિંતા રેટિંગ સ્કેલ-૧૪',
    category: 'Anxiety & OCD',
    guCategory: 'ચિંતા અને ઓસીડી',
    maxScore: 56,
    instruction: 'Rate each of the 14 items from 0 (Not present) to 4 (Very severe).',
    guInstruction: 'નીચેના ૧૪ લક્ષણોને ૦ (ગેરહાજર) થી ૪ (અતિશય ગંભીર) સુધી રેટ કરો.',
    items: [
      {
        q: '1. Anxious mood (Worries, anticipation of the worst, fearful anticipation, irritability)',
        gu: 'ચિંતાતુર મૂડ (ચિંતા, ખરાબ થવાનો ડર, ચીડિયાપણું)',
        options: [
          { label: 'Not present', gu: 'ગેરહાજર', score: 0 },
          { label: 'Mild', gu: 'હળવું', score: 1 },
          { label: 'Moderate', gu: 'મધ્યમ', score: 2 },
          { label: 'Severe', gu: 'ગંભીર', score: 3 },
          { label: 'Very severe', gu: 'અતિશય ગંભીર', score: 4 },
        ],
      },
      {
        q: '2. Tension (Feelings of tension, fatigability, startle response, moved to tears easily, trembling, restlessness)',
        gu: 'તણાવ (અકળામણ, થાક, ચોંકી જવું, જલ્દી રડી પડવું, ધ્રુજારી, બેચેની)',
        options: [
          { label: 'Not present', gu: 'ગેરહાજર', score: 0 },
          { label: 'Mild', gu: 'હળવું', score: 1 },
          { label: 'Moderate', gu: 'મધ્યમ', score: 2 },
          { label: 'Severe', gu: 'ગંભીર', score: 3 },
          { label: 'Very severe', gu: 'અતિશય ગંભીર', score: 4 },
        ],
      },
      {
        q: '3. Fears (Of dark, of strangers, of being left alone, of animals, of traffic, of crowds)',
        gu: 'ડર / ભય (અંધારાનો, અજાણ્યા લોકોનો, એકલા રહેવાનો, ભીડ કે ટ્રાફિકનો ડર)',
        options: [
          { label: 'Not present', gu: 'ગેરહાજર', score: 0 },
          { label: 'Mild', gu: 'હળવું', score: 1 },
          { label: 'Moderate', gu: 'મધ્યમ', score: 2 },
          { label: 'Severe', gu: 'ગંભીર', score: 3 },
          { label: 'Very severe', gu: 'અતિશય ગંભીર', score: 4 },
        ],
      },
      {
        q: '4. Insomnia (Difficulty in falling asleep, broken sleep, unsatisfying sleep, nightmares)',
        gu: 'અનિદ્રા (ઊંઘ ન આવવી, તૂટક ઊંઘ, ખરાબ સપના આવવા)',
        options: [
          { label: 'Not present', gu: 'ગેરહાજર', score: 0 },
          { label: 'Mild', gu: 'હળવું', score: 1 },
          { label: 'Moderate', gu: 'મધ્યમ', score: 2 },
          { label: 'Severe', gu: 'ગંભીર', score: 3 },
          { label: 'Very severe', gu: 'અતિશય ગંભીર', score: 4 },
        ],
      },
      {
        q: '5. Intellectual (Difficulty in concentration, poor memory)',
        gu: 'બૌદ્ધિક/ધ્યાન તકલીફ (ધ્યાન કેન્દ્રિત ન થવું, યાદશક્તિ નબળી લાગવી)',
        options: [
          { label: 'Not present', gu: 'ગેરહાજર', score: 0 },
          { label: 'Mild', gu: 'હળવું', score: 1 },
          { label: 'Moderate', gu: 'મધ્યમ', score: 2 },
          { label: 'Severe', gu: 'ગંભીર', score: 3 },
          { label: 'Very severe', gu: 'અતિશય ગંભીર', score: 4 },
        ],
      },
      {
        q: '6. Depressed mood (Loss of interest, lack of pleasure in hobbies, depression, early waking)',
        gu: 'ઉદાસ મૂડ (રસ ઘટી જવો, શોખમાં આનંદ ન આવવો, વહેલા જાગી જવું)',
        options: [
          { label: 'Not present', gu: 'ગેરહાજર', score: 0 },
          { label: 'Mild', gu: 'હળવું', score: 1 },
          { label: 'Moderate', gu: 'મધ્યમ', score: 2 },
          { label: 'Severe', gu: 'ગંભીર', score: 3 },
          { label: 'Very severe', gu: 'અતિશય ગંભીર', score: 4 },
        ],
      },
      {
        q: '7. Somatic - muscular (Pains and aches, twitching, stiffness, grinding of teeth, unsteady voice)',
        gu: 'સ્નાયુઓના લક્ષણો (શરીરમાં દુખાવો, સ્નાયુ ખેંચાવા, અકડાઈ જવું, દાંત કચકચાવવા)',
        options: [
          { label: 'Not present', gu: 'ગેરહાજર', score: 0 },
          { label: 'Mild', gu: 'હળવું', score: 1 },
          { label: 'Moderate', gu: 'મધ્યમ', score: 2 },
          { label: 'Severe', gu: 'ગંભીર', score: 3 },
          { label: 'Very severe', gu: 'અતિશય ગંભીર', score: 4 },
        ],
      },
      {
        q: '8. Somatic - sensory (Tinnitus, blurring of vision, hot and cold flushes, weakness, pricking sensation)',
        gu: 'સંવેદનાત્મક લક્ષણો (કાનમાં અવાજ આવવો, ઝાંખું દેખાવું, ગરમ-ઠંડા લવારા, ઝણઝણાટી)',
        options: [
          { label: 'Not present', gu: 'ગેરહાજર', score: 0 },
          { label: 'Mild', gu: 'હળવું', score: 1 },
          { label: 'Moderate', gu: 'મધ્યમ', score: 2 },
          { label: 'Severe', gu: 'ગંભીર', score: 3 },
          { label: 'Very severe', gu: 'અતિશય ગંભીર', score: 4 },
        ],
      },
      {
        q: '9. Cardiovascular symptoms (Tachycardia, palpitations, pain in chest, throbbing of vessels, fainting)',
        gu: 'હૃદયના લક્ષણો (ધબકારા વધી જવા, છાતીમાં દુખાવો, ચક્કર આવવા)',
        options: [
          { label: 'Not present', gu: 'ગેરહાજર', score: 0 },
          { label: 'Mild', gu: 'હળવું', score: 1 },
          { label: 'Moderate', gu: 'મધ્યમ', score: 2 },
          { label: 'Severe', gu: 'ગંભીર', score: 3 },
          { label: 'Very severe', gu: 'અતિશય ગંભીર', score: 4 },
        ],
      },
      {
        q: '10. Respiratory symptoms (Pressure or constriction in chest, choking feelings, sighing, dyspnea)',
        gu: 'શ્વાસના લક્ષણો (છાતીમાં ભીંસ લાગવી, ગળું રૂંધાવું, નિસાસા નાખવા, શ્વાસ ચડવો)',
        options: [
          { label: 'Not present', gu: 'ગેરહાજર', score: 0 },
          { label: 'Mild', gu: 'હળવું', score: 1 },
          { label: 'Moderate', gu: 'મધ્યમ', score: 2 },
          { label: 'Severe', gu: 'ગંભીર', score: 3 },
          { label: 'Very severe', gu: 'અતિશય ગંભીર', score: 4 },
        ],
      },
      {
        q: '11. Gastrointestinal symptoms (Difficulty swallowing, wind, abdominal pain, burning, nausea, loose bowels)',
        gu: 'પેટના લક્ષણો (ગળવામાં તકલીફ, ગેસ, પેટમાં દુખાવો/બળતરા, ઉબકા, ઝાડા/કબજિયાત)',
        options: [
          { label: 'Not present', gu: 'ગેરહાજર', score: 0 },
          { label: 'Mild', gu: 'હળવું', score: 1 },
          { label: 'Moderate', gu: 'મધ્યમ', score: 2 },
          { label: 'Severe', gu: 'ગંભીર', score: 3 },
          { label: 'Very severe', gu: 'અતિશય ગંભીર', score: 4 },
        ],
      },
      {
        q: '12. Genitourinary symptoms (Frequency/urgency of micturition, amenorrhea, loss of libido, impotence)',
        gu: 'પેશાબ અને જાતીય લક્ષણો (વારંવાર પેશાબ જવું, માસિકની અનિયમિતતા, જાતીય નબળાઈ)',
        options: [
          { label: 'Not present', gu: 'ગેરહાજર', score: 0 },
          { label: 'Mild', gu: 'હળવું', score: 1 },
          { label: 'Moderate', gu: 'મધ્યમ', score: 2 },
          { label: 'Severe', gu: 'ગંભીર', score: 3 },
          { label: 'Very severe', gu: 'અતિશય ગંભીર', score: 4 },
        ],
      },
      {
        q: '13. Autonomic symptoms (Dry mouth, flushing, pallor, tendency to sweat, giddiness, tension headache)',
        gu: 'ઓટોનોમિક લક્ષણો (મોં સુકાવું, પરસેવો વળવો, ચક્કર આવવા, તણાવનો માથાનો દુખાવો)',
        options: [
          { label: 'Not present', gu: 'ગેરહાજર', score: 0 },
          { label: 'Mild', gu: 'હળવું', score: 1 },
          { label: 'Moderate', gu: 'મધ્યમ', score: 2 },
          { label: 'Severe', gu: 'ગંભીર', score: 3 },
          { label: 'Very severe', gu: 'અતિશય ગંભીર', score: 4 },
        ],
      },
      {
        q: '14. Behavior at interview (Fidgeting, restlessness, tremor of hands, furrowed brow, strained face, sighing)',
        gu: 'ઇન્ટરવ્યૂ દરમિયાન વર્તન (બેચેની, હાથ ધ્રુજવા, કપાળ પર કરચલી, તણાવગ્રસ્ત ચહેરો)',
        options: [
          { label: 'Not present', gu: 'ગેરહાજર', score: 0 },
          { label: 'Mild', gu: 'હળવું', score: 1 },
          { label: 'Moderate', gu: 'મધ્યમ', score: 2 },
          { label: 'Severe', gu: 'ગંભીર', score: 3 },
          { label: 'Very severe', gu: 'અતિશય ગંભીર', score: 4 },
        ],
      },
    ],
    interpretations: [
      { min: 0, max: 17, level: 'Mild Severity (<17)', gu: 'હળવી ચિંતા', color: 'emerald', advice: 'Mild anxiety; relaxation therapy, CBT & reassurance.' },
      { min: 18, max: 24, level: 'Mild to Moderate Severity (18–24)', gu: 'હળવી થી મધ્યમ ચિંતા', color: 'amber', advice: 'Consider SSRI/SNRI therapy and CBT.' },
      { min: 25, max: 30, level: 'Moderate to Severe (25–30)', gu: 'મધ્યમ થી ગંભીર ચિંતા', color: 'orange', advice: 'Active pharmacotherapy + psychotherapy indicated.' },
      { min: 31, max: 56, level: 'Very Severe Anxiety (>30)', gu: 'અતિશય ગંભીર ચિંતા', color: 'red', advice: 'Severe somatic & psychic anxiety; close monitoring required.' },
    ],
  },
// ==========================================================================
  // NICHQ Vanderbilt ADHD Assessment Scale - PARENT Informant (55 Items)
  // ==========================================================================
  {
    id: 'vanderbilt_parent',
    code: 'NICHQ-Parent',
    name: 'NICHQ Vanderbilt ADHD Assessment Scale (Parent Informant)',
    guName: 'બાળકો માટે ADHD મૂલ્યાંકન સ્કેલ - માતા-પિતા (Parent)',
    category: 'Child & Adolescent',
    guCategory: 'બાળ મનોચિકિત્સા (ADHD)',
    maxScore: 181,
    instruction:
      'Rate behaviors over the past 6 months. Scores of 2 or 3 (Often / Very Often) count as positive symptoms. Subtype threshold: ≥6/9 Inattentive (Q1–9) and/or ≥6/9 Hyperactive (Q10–18) PLUS Performance impairment (4 or 5 on Q48–55).',
    guInstruction:
      'છેલ્લા ૬ મહિનાના બાળકના વર્તન મુજબ રેટિંગ આપો. પ્રશ્ન ૧-૪૭ માં ૨ અથવા ૩ સ્કોર પોઝિટિવ ગણાય, અને પ્રશ્ન ૪૮-૫૫ માં ૪ અથવા ૫ સ્કોર સમસ્યા દર્શાવે છે.',
    subscaleConfig: [
      { label: 'Inattentive (Q1–9) [≥6 positive]', gu: 'ધ્યાનનો અભાવ', start: 0, end: 8, max: 27, countGe2: true },
      { label: 'Hyperactive/Impulsive (Q10–18) [≥6 positive]', gu: 'અતિચંચળતા', start: 9, end: 17, max: 27, countGe2: true },
      { label: 'ODD Screen (Q19–26) [≥4 positive]', gu: 'હઠીલું વર્તન', start: 18, end: 25, max: 24, countGe2: true },
      { label: 'Conduct Screen (Q27–40) [≥3 positive]', gu: 'વર્તન વિકાર', start: 26, end: 39, max: 42, countGe2: true },
      { label: 'Anxiety/Depression (Q41–47) [≥3 positive]', gu: 'ચિંતા/ઉદાસી', start: 40, end: 46, max: 21, countGe2: true },
      { label: 'Performance (Q48–55)', gu: 'પ્રદર્શન', start: 47, end: 54, max: 40 },
    ],
    items: [
      // 1-9 Inattentive
      {
        q: '1. Does not pay attention to details or makes careless mistakes with, for example, homework',
        gu: 'વિગતો પર ધ્યાન ન આપવું અથવા હોમવર્કમાં બેદરકારીભરી ભૂલો કરવી',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '2. Has difficulty keeping attention to what needs to be done',
        gu: 'જે કામ કરવાનું હોય તેમાં ધ્યાન ટકાવી રાખવામાં મુશ્કેલી પડવી',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '3. Does not seem to listen when spoken to directly',
        gu: 'સીધી રીતે વાત કરવામાં આવે ત્યારે સાંભળતો ન હોય તેવું લાગવું',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '4. Does not follow through when given directions and fails to finish activities (not due to refusal or failure to understand)',
        gu: 'સૂચનાઓનું પાલન ન કરવું અને કામ અધૂરું છોડી દેવું',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '5. Has difficulty organizing tasks and activities',
        gu: 'કામ અને પ્રવૃત્તિઓને વ્યવસ્થિત ગોઠવવામાં મુશ્કેલી પડવી',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '6. Avoids, dislikes, or does not want to start tasks that require ongoing mental effort',
        gu: 'માનસિક મહેનતવાળા કામ (જેમ કે ભણવું/હોમવર્ક) કરવાનું ટાળવું',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '7. Loses things necessary for tasks or activities (toys, assignments, pencils, or books)',
        gu: 'જરૂરી વસ્તુઓ (પેન્સિલ, ચોપડી, રમકડાં) વારંવાર ખોઈ નાખવી',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '8. Is easily distracted by noises or other stimuli',
        gu: 'આજુબાજુના અવાજ કે અન્ય વસ્તુઓથી તરત જ ધ્યાન ભટકી જવું',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '9. Is forgetful in daily activities',
        gu: 'રોજિંદા કામકાજમાં વારંવાર ભૂલી જવું',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      // 10-18 Hyperactive / Impulsive
      {
        q: '10. Fidgets with hands or feet or squirms in seat',
        gu: 'બેઠા-બેઠા હાથ કે પગ હલાવ્યા કરવા અથવા સળવળવું',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '11. Leaves seat when remaining seated is expected',
        gu: 'જ્યાં બેસી રહેવાનું હોય (ક્લાસ/જમતી વખતે) ત્યાંથી ઊભા થઈ જવું',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '12. Runs about or climbs too much when remaining seated is expected',
        gu: 'અયોગ્ય સમયે ખૂબ દોડાદોડ કરવી કે ઊંચે ચડી જવું',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '13. Has difficulty playing or beginning quiet play activities',
        gu: 'શાંતિથી બેસીને રમવામાં મુશ્કેલી પડવી',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '14. Is "on the go" or often acts as if "driven by a motor"',
        gu: 'સતત હરતા-ફરતા રહેવું જાણે અંદર મોટર ફીટ કરી હોય',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '15. Talks too much',
        gu: 'ખૂબ જ વધારે બોલવું',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '16. Blurts out answers before questions have been completed',
        gu: 'પ્રશ્ન પૂરો થાય તે પહેલાં જ જવાબ બોલી દેવો',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '17. Has difficulty waiting his or her turn',
        gu: 'પોતાનો વારો આવે ત્યાં સુધી રાહ જોવામાં મુશ્કેલી પડવી',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: "18. Interrupts or intrudes in on others' conversations and/or activities",
        gu: 'બીજાની વાતચીત કે રમતમાં વચ્ચે દખલ કરવી',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      // 19-26 Oppositional-Defiant
      {
        q: '19. Argues with adults',
        gu: 'વડીલો સાથે દલીલો કરવી',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '20. Loses temper',
        gu: 'વારંવાર ગુસ્સો ગુમાવવો',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: "21. Actively defies or refuses to go along with adults' requests or rules",
        gu: 'વડીલોની વાત કે નિયમો માનવાનો સ્પષ્ટ ઇનકાર કરવો',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '22. Deliberately annoys people',
        gu: 'જાણીજોઈને લોકોને હેરાન કરવા',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '23. Blames others for his or her mistakes or misbehaviors',
        gu: 'પોતાની ભૂલોનો દોષ બીજા પર નાખવો',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '24. Is touchy or easily annoyed by others',
        gu: 'નાની વાતમાં જલ્દી ખિજાઈ કે ચિડાઈ જવું',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '25. Is angry or resentful',
        gu: 'ગુસ્સાવાળું અને નારાજ રહેવું',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '26. Is spiteful and wants to get even',
        gu: 'વેરભાવ રાખવો અને બદલો લેવાની વૃત્તિ રાખવી',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      // 27-40 Conduct
      {
        q: '27. Bullies, threatens, or intimidates others',
        gu: 'બીજા બાળકોને ધમકાવવા કે ડરાવવા',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '28. Starts physical fights',
        gu: 'મારામારીની શરૂઆત કરવી',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '29. Lies to get out of trouble or to avoid obligations (i.e., "cons" others)',
        gu: 'બચવા માટે ખોટું બોલવું',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '30. Is truant from school (skips school) without permission',
        gu: 'પરવાનગી વિના સ્કૂલમાંથી ભાગી જવું / ગુલ્લી મારવી',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '31. Is physically cruel to people',
        gu: 'લોકો પ્રત્યે શારીરિક ક્રૂરતા દાખવવી',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '32. Has stolen things that have value',
        gu: 'કિંમતી વસ્તુઓની ચોરી કરવી',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: "33. Deliberately destroys others' property",
        gu: 'જાણીજોઈને બીજાની વસ્તુઓ તોડી નાખવી',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '34. Has used a weapon that can cause serious harm (bat, knife, brick, gun)',
        gu: 'નુકસાન પહોંચાડે તેવા હથિયાર/વસ્તુનો ઉપયોગ કરવો',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '35. Is physically cruel to animals',
        gu: 'પ્રાણીઓને હેરાન કરવા કે મારવા',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '36. Has deliberately set fires to cause damage',
        gu: 'નુકસાન કરવા જાણીજોઈને આગ લગાડવી',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: "37. Has broken into someone else's home, business, or car",
        gu: 'બીજાના ઘર કે ગાડીમાં ઘૂસણખોરી કરવી',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '38. Has stayed out at night without permission',
        gu: 'પરવાનગી વિના રાત્રે ઘરની બહાર રહેવું',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '39. Has run away from home overnight',
        gu: 'રાત્રે ઘરેથી ભાગી જવું',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '40. Has forced someone into sexual activity',
        gu: 'કોઈની સાથે બળજબરીથી જાતીય વર્તન કરવું',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      // 41-47 Anxiety / Depression
      {
        q: '41. Is fearful, anxious, or worried',
        gu: 'ડરેલું, ચિંતિત કે ગભરાયેલું રહેવું',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '42. Is afraid to try new things for fear of making mistakes',
        gu: 'ભૂલ થવાના ડરથી નવું કામ કરવાથી ડરવું',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '43. Feels worthless or inferior',
        gu: 'પોતાની જાતને નકામી કે ઉતરતી સમજવી',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '44. Blames self for problems, feels guilty',
        gu: 'સમસ્યાઓ માટે પોતાને દોષી માનવું',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '45. Feels lonely, unwanted, or unloved; complains that "no one loves him or her"',
        gu: 'એકલતા લાગવી કે કોઈ પ્રેમ નથી કરતું તેવું લાગવું',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '46. Is sad, unhappy, or depressed',
        gu: 'ઉદાસ અને નાખુશ રહેવું',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '47. Is self-conscious or easily embarrassed',
        gu: 'જલ્દી શરમાઈ જવું કે સંકોચ અનુભવવો',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      // 48-55 Performance (1-5)
      {
        q: '48. [Performance] Overall school performance',
        gu: '[પ્રદર્શન] સ્કૂલનું એકંદર પ્રદર્શન',
        options: [
          { label: 'Excellent', gu: 'ઉત્તમ', score: 1 },
          { label: 'Above Average', gu: 'સરેરાશથી સારું', score: 2 },
          { label: 'Average', gu: 'સરેરાશ', score: 3 },
          { label: 'Somewhat of a Problem', gu: 'થોડી સમસ્યા', score: 4 },
          { label: 'Problematic', gu: 'ગંભીર સમસ્યા', score: 5 },
        ],
      },
      {
        q: '49. [Performance] Reading',
        gu: '[પ્રદર્શન] વાંચન',
        options: [
          { label: 'Excellent', gu: 'ઉત્તમ', score: 1 },
          { label: 'Above Average', gu: 'સરેરાશથી સારું', score: 2 },
          { label: 'Average', gu: 'સરેરાશ', score: 3 },
          { label: 'Somewhat of a Problem', gu: 'થોડી સમસ્યા', score: 4 },
          { label: 'Problematic', gu: 'ગંભીર સમસ્યા', score: 5 },
        ],
      },
      {
        q: '50. [Performance] Writing',
        gu: '[પ્રદર્શન] લેખન',
        options: [
          { label: 'Excellent', gu: 'ઉત્તમ', score: 1 },
          { label: 'Above Average', gu: 'સરેરાશથી સારું', score: 2 },
          { label: 'Average', gu: 'સરેરાશ', score: 3 },
          { label: 'Somewhat of a Problem', gu: 'થોડી સમસ્યા', score: 4 },
          { label: 'Problematic', gu: 'ગંભીર સમસ્યા', score: 5 },
        ],
      },
      {
        q: '51. [Performance] Mathematics',
        gu: '[પ્રદર્શન] ગણિત',
        options: [
          { label: 'Excellent', gu: 'ઉત્તમ', score: 1 },
          { label: 'Above Average', gu: 'સરેરાશથી સારું', score: 2 },
          { label: 'Average', gu: 'સરેરાશ', score: 3 },
          { label: 'Somewhat of a Problem', gu: 'થોડી સમસ્યા', score: 4 },
          { label: 'Problematic', gu: 'ગંભીર સમસ્યા', score: 5 },
        ],
      },
      {
        q: '52. [Performance] Relationship with parents',
        gu: '[પ્રદર્શન] માતા-પિતા સાથેના સંબંધો',
        options: [
          { label: 'Excellent', gu: 'ઉત્તમ', score: 1 },
          { label: 'Above Average', gu: 'સરેરાશથી સારું', score: 2 },
          { label: 'Average', gu: 'સરેરાશ', score: 3 },
          { label: 'Somewhat of a Problem', gu: 'થોડી સમસ્યા', score: 4 },
          { label: 'Problematic', gu: 'ગંભીર સમસ્યા', score: 5 },
        ],
      },
      {
        q: '53. [Performance] Relationship with siblings',
        gu: '[પ્રદર્શન] ભાઈ-બહેન સાથેના સંબંધો',
        options: [
          { label: 'Excellent', gu: 'ઉત્તમ', score: 1 },
          { label: 'Above Average', gu: 'સરેરાશથી સારું', score: 2 },
          { label: 'Average', gu: 'સરેરાશ', score: 3 },
          { label: 'Somewhat of a Problem', gu: 'થોડી સમસ્યા', score: 4 },
          { label: 'Problematic', gu: 'ગંભીર સમસ્યા', score: 5 },
        ],
      },
      {
        q: '54. [Performance] Relationship with peers',
        gu: '[પ્રદર્શન] મિત્રો સાથેના સંબંધો',
        options: [
          { label: 'Excellent', gu: 'ઉત્તમ', score: 1 },
          { label: 'Above Average', gu: 'સરેરાશથી સારું', score: 2 },
          { label: 'Average', gu: 'સરેરાશ', score: 3 },
          { label: 'Somewhat of a Problem', gu: 'થોડી સમસ્યા', score: 4 },
          { label: 'Problematic', gu: 'ગંભીર સમસ્યા', score: 5 },
        ],
      },
      {
        q: '55. [Performance] Participation in organized activities (e.g., teams)',
        gu: '[પ્રદર્શન] રમતગમત/સામૂહિક પ્રવૃત્તિઓમાં ભાગ લેવો',
        options: [
          { label: 'Excellent', gu: 'ઉત્તમ', score: 1 },
          { label: 'Above Average', gu: 'સરેરાશથી સારું', score: 2 },
          { label: 'Average', gu: 'સરેરાશ', score: 3 },
          { label: 'Somewhat of a Problem', gu: 'થોડી સમસ્યા', score: 4 },
          { label: 'Problematic', gu: 'ગંભીર સમસ્યા', score: 5 },
        ],
      },
    ],
    interpretations: [
      {
        min: 0,
        max: 25,
        level: 'Below ADHD Symptom Threshold',
        gu: 'સામાન્ય / ઓછા લક્ષણો',
        color: 'emerald',
        advice: 'ADHD requires ≥6/9 items scored 2 or 3 in Inattention (Q1–9) and/or Hyperactivity (Q10–18) PLUS at least one Performance score of 4 or 5 (Q48–55).',
      },
      {
        min: 26,
        max: 55,
        level: 'Elevated ADHD / Behavioral Symptoms',
        gu: 'ADHD લક્ષણો હાજર',
        color: 'amber',
        advice: 'Verify cross-setting impairment (Home + School Teacher form) per DSM-5-TR criteria.',
      },
      {
        min: 56,
        max: 181,
        level: 'High Symptom Burden & Comorbidity Screen',
        gu: 'તીવ્ર ADHD અને વર્તન સમસ્યા',
        color: 'red',
        advice: 'Check ODD (≥4/8 on Q19–26), Conduct (≥3/14 on Q27–40), and Anxiety/Depression (≥3/7 on Q41–47) screens.',
      },
    ],
  },

  // ==========================================================================
  // NICHQ Vanderbilt ADHD Assessment Scale - TEACHER Informant (43 Items)
  // ==========================================================================
  {
    id: 'vanderbilt_teacher',
    code: 'NICHQ-Teacher',
    name: 'NICHQ Vanderbilt ADHD Assessment Scale (Teacher Informant)',
    guName: 'બાળકો માટે ADHD મૂલ્યાંકન સ્કેલ - શિક્ષક (Teacher)',
    category: 'Child & Adolescent',
    guCategory: 'બાળ મનોચિકિત્સા (ADHD)',
    maxScore: 145,
    instruction:
      'Teacher classroom rating (Q1–35 Symptoms, Q36–43 Academic/Classroom Performance). Subtype threshold: ≥6/9 Inattentive (Q1–9) and/or ≥6/9 Hyperactive (Q10–18) PLUS Performance score 4 or 5 (Q36–43).',
    guInstruction:
      'શાળાના વર્ગખંડના વર્તન મુજબ શિક્ષક દ્વારા રેટિંગ (પ્રશ્ન ૧-૩૫ લક્ષણો, ૩૬-૪૩ શૈક્ષણિક અને વર્ગખંડ પ્રદર્શન).',
    subscaleConfig: [
      { label: 'Inattentive (Q1–9) [≥6 positive]', gu: 'ધ્યાનનો અભાવ', start: 0, end: 8, max: 27, countGe2: true },
      { label: 'Hyperactive/Impulsive (Q10–18) [≥6 positive]', gu: 'અતિચંચળતા', start: 9, end: 17, max: 27, countGe2: true },
      { label: 'ODD/Conduct (Q19–28) [≥3 positive]', gu: 'વર્તન વિકાર', start: 18, end: 27, max: 30, countGe2: true },
      { label: 'Anxiety/Depression (Q29–35) [≥3 positive]', gu: 'ચિંતા/ઉદાસી', start: 28, end: 34, max: 21, countGe2: true },
      { label: 'Performance (Q36–43)', gu: 'શાળા પ્રદર્શન', start: 35, end: 42, max: 40 },
    ],
    items: [
      // 1-9 Inattentive
      {
        q: '1. Fails to give attention to details or makes careless mistakes in schoolwork',
        gu: 'શાળાના કામમાં વિગતો પર ધ્યાન ન આપવું અથવા બેદરકારીભરી ભૂલો કરવી',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '2. Has difficulty sustaining attention to tasks or activities',
        gu: 'કામ કે પ્રવૃત્તિઓમાં ધ્યાન ટકાવી રાખવામાં મુશ્કેલી પડવી',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '3. Does not seem to listen when spoken to directly',
        gu: 'સીધી રીતે વાત કરવામાં આવે ત્યારે સાંભળતો ન હોય તેવું લાગવું',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '4. Does not follow through on instructions and fails to finish schoolwork',
        gu: 'સૂચનાઓનું પાલન ન કરવું અને સ્કૂલનું કામ અધૂરું છોડી દેવું',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '5. Has difficulty organizing tasks and activities',
        gu: 'કામ અને પ્રવૃત્તિઓને વ્યવસ્થિત ગોઠવવામાં મુશ્કેલી પડવી',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '6. Avoids, dislikes, or is reluctant to engage in tasks that require sustained mental effort',
        gu: 'સતત માનસિક મહેનતવાળા કામ કરવાનું ટાળવું',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '7. Loses things necessary for tasks or activities (school assignments, pencils, or books)',
        gu: 'જરૂરી વસ્તુઓ (ચોપડી, પેન્સિલ, અસાઇનમેન્ટ) વારંવાર ખોઈ નાખવી',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '8. Is easily distracted by extraneous stimuli',
        gu: 'બહારના અવાજ કે અન્ય વસ્તુઓથી તરત જ ધ્યાન ભટકી જવું',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '9. Is forgetful in daily activities',
        gu: 'રોજિંદા કામકાજમાં વારંવાર ભૂલી જવું',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      // 10-18 Hyperactive / Impulsive
      {
        q: '10. Fidgets with hands or feet or squirms in seat',
        gu: 'બેન્ચ પર બેઠા-બેઠા હાથ કે પગ હલાવ્યા કરવા અથવા સળવળવું',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '11. Leaves seat in classroom or in other situations in which remaining seated is expected',
        gu: 'વર્ગખંડમાં બેસી રહેવાનું હોય ત્યારે પોતાની જગ્યાએથી ઊભા થઈ જવું',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '12. Runs about or climbs excessively in situations in which remaining seated is expected',
        gu: 'વર્ગખંડમાં ખૂબ દોડાદોડ કરવી કે ઊંચે ચડી જવું',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '13. Has difficulty playing or engaging in leisure activities quietly',
        gu: 'શાંતિથી બેસીને પ્રવૃત્તિ કરવામાં મુશ્કેલી પડવી',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '14. Is "on the go" or often acts as if "driven by a motor"',
        gu: 'સતત હરતા-ફરતા રહેવું જાણે અંદર મોટર ફીટ કરી હોય',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '15. Talks excessively',
        gu: 'વર્ગમાં ખૂબ જ વધારે બોલવું',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '16. Blurts out answers before questions have been completed',
        gu: 'શિક્ષક પ્રશ્ન પૂરો કરે તે પહેલાં જ જવાબ બોલી દેવો',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '17. Has difficulty waiting in line',
        gu: 'લાઇનમાં પોતાનો વારો આવે ત્યાં સુધી રાહ જોવામાં મુશ્કેલી પડવી',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '18. Interrupts or intrudes on others (e.g., butts into conversations/games)',
        gu: 'બીજા વિદ્યાર્થીઓની વાતચીત કે રમતમાં વચ્ચે દખલ કરવી',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      // 19-28 ODD / Conduct
      {
        q: '19. Loses temper',
        gu: 'વારંવાર ગુસ્સો ગુમાવવો',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: "20. Actively defies or refuses to comply with adult's requests or rules",
        gu: 'શિક્ષકની સૂચના કે શાળાના નિયમો માનવાનો સ્પષ્ટ ઇનકાર કરવો',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '21. Is angry or resentful',
        gu: 'ગુસ્સાવાળું અને નારાજ રહેવું',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '22. Is spiteful and vindictive',
        gu: 'વેરભાવ રાખવો અને બદલો લેવાની વૃત્તિ રાખવી',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '23. Bullies, threatens, or intimidates others',
        gu: 'બીજા વિદ્યાર્થીઓને ધમકાવવા કે ડરાવવા',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '24. Initiates physical fights',
        gu: 'મારામારીની શરૂઆત કરવી',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '25. Lies to obtain goods for favors or to avoid obligations (e.g., "cons" others)',
        gu: 'જવાબદારીમાંથી બચવા ખોટું બોલવું',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '26. Is physically cruel to people',
        gu: 'લોકો પ્રત્યે શારીરિક ક્રૂરતા દાખવવી',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '27. Has stolen items of nontrivial value',
        gu: 'કિંમતી વસ્તુઓની ચોરી કરવી',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: "28. Deliberately destroys others' property",
        gu: 'જાણીજોઈને બીજાની કે શાળાની વસ્તુઓ તોડી નાખવી',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      // 29-35 Anxiety / Depression
      {
        q: '29. Is fearful, anxious, or worried',
        gu: 'ડરેલું, ચિંતિત કે ગભરાયેલું રહેવું',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '30. Is self-conscious or easily embarrassed',
        gu: 'જલ્દી શરમાઈ જવું કે સંકોચ અનુભવવો',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '31. Is afraid to try new things for fear of making mistakes',
        gu: 'ભૂલ થવાના ડરથી નવું કામ કરવાથી ડરવું',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '32. Feels worthless or inferior',
        gu: 'પોતાની જાતને નકામી કે ઉતરતી સમજવી',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '33. Blames self for problems; feels guilty',
        gu: 'સમસ્યાઓ માટે પોતાને દોષી માનવું',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '34. Feels lonely, unwanted, or unloved; complains that "no one loves him or her"',
        gu: 'એકલતા લાગવી કે કોઈ પ્રેમ નથી કરતું તેવું લાગવું',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      {
        q: '35. Is sad, unhappy, or depressed',
        gu: 'ઉદાસ અને નાખુશ રહેવું',
        options: [
          { label: 'Never', gu: 'ક્યારેય નહીં', score: 0 },
          { label: 'Occasionally', gu: 'ક્યારેક', score: 1 },
          { label: 'Often', gu: 'વારંવાર', score: 2 },
          { label: 'Very Often', gu: 'ખૂબ જ વારંવાર', score: 3 },
        ],
      },
      // 36-43 Academic & Classroom Behavioral Performance (1-5)
      {
        q: '36. [Academic Performance] Reading',
        gu: '[શૈક્ષણિક પ્રદર્શન] વાંચન',
        options: [
          { label: 'Excellent', gu: 'ઉત્તમ', score: 1 },
          { label: 'Above Average', gu: 'સરેરાશથી સારું', score: 2 },
          { label: 'Average', gu: 'સરેરાશ', score: 3 },
          { label: 'Somewhat of a Problem', gu: 'થોડી સમસ્યા', score: 4 },
          { label: 'Problematic', gu: 'ગંભીર સમસ્યા', score: 5 },
        ],
      },
      {
        q: '37. [Academic Performance] Mathematics',
        gu: '[શૈક્ષણિક પ્રદર્શન] ગણિત',
        options: [
          { label: 'Excellent', gu: 'ઉત્તમ', score: 1 },
          { label: 'Above Average', gu: 'સરેરાશથી સારું', score: 2 },
          { label: 'Average', gu: 'સરેરાશ', score: 3 },
          { label: 'Somewhat of a Problem', gu: 'થોડી સમસ્યા', score: 4 },
          { label: 'Problematic', gu: 'ગંભીર સમસ્યા', score: 5 },
        ],
      },
      {
        q: '38. [Academic Performance] Written expression',
        gu: '[શૈક્ષણિક પ્રદર્શન] લેખન',
        options: [
          { label: 'Excellent', gu: 'ઉત્તમ', score: 1 },
          { label: 'Above Average', gu: 'સરેરાશથી સારું', score: 2 },
          { label: 'Average', gu: 'સરેરાશ', score: 3 },
          { label: 'Somewhat of a Problem', gu: 'થોડી સમસ્યા', score: 4 },
          { label: 'Problematic', gu: 'ગંભીર સમસ્યા', score: 5 },
        ],
      },
      {
        q: '39. [Classroom Behavioral] Relationship with peers',
        gu: '[વર્ગખંડ વર્તન] સહાધ્યાયીઓ સાથેના સંબંધો',
        options: [
          { label: 'Excellent', gu: 'ઉત્તમ', score: 1 },
          { label: 'Above Average', gu: 'સરેરાશથી સારું', score: 2 },
          { label: 'Average', gu: 'સરેરાશ', score: 3 },
          { label: 'Somewhat of a Problem', gu: 'થોડી સમસ્યા', score: 4 },
          { label: 'Problematic', gu: 'ગંભીર સમસ્યા', score: 5 },
        ],
      },
      {
        q: '40. [Classroom Behavioral] Following directions',
        gu: '[વર્ગખંડ વર્તન] સૂચનાઓનું પાલન કરવું',
        options: [
          { label: 'Excellent', gu: 'ઉત્તમ', score: 1 },
          { label: 'Above Average', gu: 'સરેરાશથી સારું', score: 2 },
          { label: 'Average', gu: 'સરેરાશ', score: 3 },
          { label: 'Somewhat of a Problem', gu: 'થોડી સમસ્યા', score: 4 },
          { label: 'Problematic', gu: 'ગંભીર સમસ્યા', score: 5 },
        ],
      },
      {
        q: '41. [Classroom Behavioral] Disrupting class',
        gu: '[વર્ગખંડ વર્તન] વર્ગમાં ખલેલ પહોંચાડવી',
        options: [
          { label: 'Excellent', gu: 'ઉત્તમ (ખલેલ નથી)', score: 1 },
          { label: 'Above Average', gu: 'સરેરાશથી સારું', score: 2 },
          { label: 'Average', gu: 'સરેરાશ', score: 3 },
          { label: 'Somewhat of a Problem', gu: 'થોડી સમસ્યા', score: 4 },
          { label: 'Problematic', gu: 'ગંભીર સમસ્યા', score: 5 },
        ],
      },
      {
        q: '42. [Classroom Behavioral] Assignment completion',
        gu: '[વર્ગખંડ વર્તન] અસાઇનમેન્ટ/કામ પૂર્ણ કરવું',
        options: [
          { label: 'Excellent', gu: 'ઉત્તમ', score: 1 },
          { label: 'Above Average', gu: 'સરેરાશથી સારું', score: 2 },
          { label: 'Average', gu: 'સરેરાશ', score: 3 },
          { label: 'Somewhat of a Problem', gu: 'થોડી સમસ્યા', score: 4 },
          { label: 'Problematic', gu: 'ગંભીર સમસ્યા', score: 5 },
        ],
      },
      {
        q: '43. [Classroom Behavioral] Organizational skills',
        gu: '[વર્ગખંડ વર્તન] વ્યવસ્થિતતા',
        options: [
          { label: 'Excellent', gu: 'ઉત્તમ', score: 1 },
          { label: 'Above Average', gu: 'સરેરાશથી સારું', score: 2 },
          { label: 'Average', gu: 'સરેરાશ', score: 3 },
          { label: 'Somewhat of a Problem', gu: 'થોડી સમસ્યા', score: 4 },
          { label: 'Problematic', gu: 'ગંભીર સમસ્યા', score: 5 },
        ],
      },
    ],
    interpretations: [
      {
        min: 0,
        max: 22,
        level: 'Below School ADHD Threshold',
        gu: 'સામાન્ય / ઓછા લક્ષણો',
        color: 'emerald',
        advice: 'Teacher ADHD screen requires ≥6/9 items scored 2 or 3 in Inattention (Q1–9) and/or Hyperactivity (Q10–18) PLUS at least one Performance score of 4 or 5 (Q36–43).',
      },
      {
        min: 23,
        max: 45,
        level: 'Elevated Classroom ADHD Symptoms',
        gu: 'શાળામાં ADHD લક્ષણો હાજર',
        color: 'amber',
        advice: 'Correlate with Parent Informant form to confirm symptoms across ≥2 settings.',
      },
      {
        min: 46,
        max: 145,
        level: 'High Classroom Symptom & Behavioral Burden',
        gu: 'તીવ્ર વર્ગખંડ સમસ્યા',
        color: 'red',
        advice: 'Check ODD/Conduct screen (≥3/10 on Q19–28) and Anxiety/Depression screen (≥3/7 on Q29–35).',
      },
    ],
  },
// ==========================================================================
  // Y-BOCS (Yale-Brown Obsessive Compulsive Scale - Complete 21-Item Interview)
  // ==========================================================================
  {
    id: 'ybocs_full',
    code: 'Y-BOCS',
    name: 'Yale-Brown Obsessive Compulsive Scale (Full 19-Item + 1b/6b)',
    guName: 'યેલ-બ્રાઉન ઓબ્સેસિવ કમ્પલ્સિવ સ્કેલ (સંપૂર્ણ Y-BOCS)',
    category: 'Anxiety & OCD',
    guCategory: 'ચિંતા અને ઓસીડી',
    maxScore: 40,
    instruction:
      'Total Y-BOCS Score (0–40) = Sum of Items 1–5 (Obsessions, 0–20) + Items 6–10 (Compulsions, 0–20). Items 1b, 6b, and 11–19 are investigational/clinical rating items automatically excluded from the 0–40 total.',
    guInstruction:
      'કુલ સ્કોર (૦–૪૦) = પ્રશ્ન ૧–૫ (વિચારો, ૦–૨૦) + પ્રશ્ન ૬–૧૦ (ક્રિયાઓ, ૦–૨૦). પ્રશ્ન 1b, 6b અને ૧૧–૧૯ વધારાની ક્લિનિકલ માહિતી માટે છે (કુલ ૪૦ સ્કોરમાં ઉમેરાતા નથી).',
    subscaleConfig: [
      { label: 'Obsession Subtotal (Q1–5)', gu: 'વિચારોનો સ્કોર (૧–૫)', start: 0, end: 4, max: 20 },
      { label: 'Compulsion Subtotal (Q6–10)', gu: 'ક્રિયાઓનો સ્કોર (૬–૧૦)', start: 6, end: 10, max: 20 },
    ],
    items: [
      // CORE OBSESSIONS (1 - 5) -> Indices 0 to 4
      {
        q: '1. Time Occupied by Obsessive Thoughts',
        gu: 'અનિચ્છનીય વિચારો (Obsessions) માં જતો સમય',
        options: [
          { label: 'None', gu: 'બિલકુલ નહીં', score: 0 },
          { label: 'Mild (< 1 hr/day or occasional intrusion)', gu: 'હળવું (દિવસમાં ૧ કલાકથી ઓછું)', score: 1 },
          { label: 'Moderate (1 to 3 hrs/day or frequent intrusion)', gu: 'મધ્યમ (દિવસમાં ૧ થી ૩ કલાક)', score: 2 },
          { label: 'Severe (> 3 and up to 8 hrs/day or very frequent)', gu: 'ગંભીર (દિવસમાં ૩ થી ૮ કલાક)', score: 3 },
          { label: 'Extreme (> 8 hrs/day or near constant intrusion)', gu: 'અતિશય ગંભીર (૮ કલાકથી વધુ / સતત)', score: 4 },
        ],
      },
      {
        q: '2. Interference Due to Obsessive Thoughts',
        gu: 'વિચારોને કારણે સામાજિક કે કામકાજમાં પડતી અડચણ',
        options: [
          { label: 'None', gu: 'કોઈ અડચણ નહીં', score: 0 },
          { label: 'Mild (slight interference, overall performance not impaired)', gu: 'હળવી અડચણ, કામકાજ ચાલુ રહે છે', score: 1 },
          { label: 'Moderate (definite interference, but still manageable)', gu: 'મધ્યમ અડચણ, મુશ્કેલીથી કામ થાય છે', score: 2 },
          { label: 'Severe (causes substantial impairment in performance)', gu: 'ગંભીર અડચણ, કામકાજમાં મોટું નુકસાન', score: 3 },
          { label: 'Extreme (incapacitating)', gu: 'અતિશય ગંભીર, કશું જ કામ ન થઈ શકે', score: 4 },
        ],
      },
      {
        q: '3. Distress Associated with Obsessive Thoughts',
        gu: 'વિચારોને કારણે થતી માનસિક બેચેની / ગભરાટ',
        options: [
          { label: 'None', gu: 'નથી', score: 0 },
          { label: 'Mild (not too disturbing)', gu: 'હળવી બેચેની', score: 1 },
          { label: 'Moderate (disturbing, but still manageable)', gu: 'મધ્યમ ગભરાટ, સહન કરી શકાય તેવો', score: 2 },
          { label: 'Severe (very disturbing)', gu: 'તીવ્ર અને ખૂબ પરેશાન કરતો ગભરાટ', score: 3 },
          { label: 'Extreme (near constant and disabling distress)', gu: 'અસહ્ય અને સતત ગભરાટ', score: 4 },
        ],
      },
      {
        q: '4. Resistance Against Obsessions',
        gu: 'અનિચ્છનીય વિચારોને રોકવાનો પ્રયત્ન',
        options: [
          { label: 'Makes an effort to always resist / minimal symptoms', gu: 'હંમેશા વિચારોને રોકવાનો પ્રયત્ન કરે છે', score: 0 },
          { label: 'Tries to resist most of the time', gu: 'મોટાભાગે રોકવાનો પ્રયત્ન કરે છે', score: 1 },
          { label: 'Makes some effort to resist', gu: 'થોડો પ્રયત્ન કરે છે', score: 2 },
          { label: 'Yields to all obsessions with some reluctance', gu: 'રોકવાનો પ્રયત્ન કર્યા વિના વિચારોને વશ થઈ જાય છે', score: 3 },
          { label: 'Completely and willingly yields to all obsessions', gu: 'સંપૂર્ણપણે વિચારોને આધીન થઈ જાય છે', score: 4 },
        ],
      },
      {
        q: '5. Degree of Control Over Obsessive Thoughts',
        gu: 'અનિચ્છનીય વિચારો પર નિયંત્રણ (કાબૂ)',
        options: [
          { label: 'Complete control', gu: 'સંપૂર્ણ કાબૂ', score: 0 },
          { label: 'Much control (usually able to stop/divert with effort)', gu: 'ઘણો કાબૂ, પ્રયત્નથી વિચાર રોકી શકે છે', score: 1 },
          { label: 'Moderate control (sometimes able to stop/divert)', gu: 'મધ્યમ કાબૂ, ક્યારેક રોકી શકે છે', score: 2 },
          { label: 'Little control (rarely successful in stopping)', gu: 'ખૂબ ઓછો કાબૂ, ભાગ્યે જ રોકી શકે છે', score: 3 },
          { label: 'No control (experienced as completely involuntary)', gu: 'બિલકુલ કાબૂ નથી', score: 4 },
        ],
      },

      // 1b (Excluded from total) -> Index 5
      {
        q: '1b. [Excluded from Total] Obsession-Free Interval (longest consecutive symptom-free waking hours/day)',
        gu: '[કુલ સ્કોરમાં સામેલ નથી] દિવસમાં સતત કેટલા કલાક વિચારો વગર શાંતિ રહે છે',
        excludeFromTotal: true,
        options: [
          { label: 'No symptoms', gu: 'કોઈ લક્ષણો નથી', score: 0 },
          { label: 'Long (> 8 consecutive hrs/day symptom-free)', gu: '૮ કલાકથી વધુ શાંતિ રહે છે', score: 1 },
          { label: 'Moderately long (> 3 to 8 consecutive hrs/day)', gu: '૩ થી ૮ કલાક શાંતિ રહે છે', score: 2 },
          { label: 'Short (1 to 3 consecutive hrs/day)', gu: '૧ થી ૩ કલાક શાંતિ રહે છે', score: 3 },
          { label: 'Extremely short (< 1 consecutive hr/day)', gu: '૧ કલાકથી પણ ઓછી શાંતિ રહે છે', score: 4 },
        ],
      },

      // CORE COMPULSIONS (6 - 10) -> Indices 6 to 10
      {
        q: '6. Time Spent Performing Compulsive Behaviors',
        gu: 'વારંવાર એકની એક ક્રિયા (Compulsions) કરવામાં જતો સમય',
        options: [
          { label: 'None', gu: 'બિલકુલ નહીં', score: 0 },
          { label: 'Mild (< 1 hr/day or occasional performance)', gu: 'હળવું (દિવસમાં ૧ કલાકથી ઓછું)', score: 1 },
          { label: 'Moderate (1 to 3 hrs/day or frequent performance)', gu: 'મધ્યમ (દિવસમાં ૧ થી ૩ કલાક)', score: 2 },
          { label: 'Severe (> 3 and up to 8 hrs/day or very frequent)', gu: 'ગંભીર (દિવસમાં ૩ થી ૮ કલાક)', score: 3 },
          { label: 'Extreme (> 8 hrs/day or near constant)', gu: 'અતિશય ગંભીર (૮ કલાકથી વધુ / સતત)', score: 4 },
        ],
      },
      {
        q: '7. Interference Due to Compulsive Behaviors',
        gu: 'ક્રિયાઓને કારણે સામાજિક કે કામકાજમાં પડતી અડચણ',
        options: [
          { label: 'None', gu: 'કોઈ અડચણ નહીં', score: 0 },
          { label: 'Mild (slight interference, overall performance not impaired)', gu: 'હળવી અડચણ', score: 1 },
          { label: 'Moderate (definite interference, but still manageable)', gu: 'મધ્યમ અડચણ', score: 2 },
          { label: 'Severe (substantial impairment in performance)', gu: 'ગંભીર અડચણ', score: 3 },
          { label: 'Extreme (incapacitating)', gu: 'અતિશય ગંભીર, કશું જ કામ ન થઈ શકે', score: 4 },
        ],
      },
      {
        q: '8. Distress Associated with Compulsive Behavior (if prevented or during performance)',
        gu: 'ક્રિયા કરતા રોકવામાં આવે તો થતી બેચેની / ગભરાટ',
        options: [
          { label: 'None', gu: 'નથી', score: 0 },
          { label: 'Mild (only slightly anxious if prevented)', gu: 'રોકવાથી હળવો ગભરાટ થાય', score: 1 },
          { label: 'Moderate (anxiety mounts but remains manageable)', gu: 'મધ્યમ ગભરાટ થાય પણ સહન થાય', score: 2 },
          { label: 'Severe (prominent and very disturbing increase in anxiety)', gu: 'રોકવાથી તીવ્ર ગભરાટ થાય', score: 3 },
          { label: 'Extreme (incapacitating anxiety from any intervention)', gu: 'રોકવાથી અસહ્ય ગભરાટ થાય', score: 4 },
        ],
      },
      {
        q: '9. Resistance Against Compulsions',
        gu: 'ક્રિયાઓને રોકવાનો પ્રયત્ન',
        options: [
          { label: 'Makes an effort to always resist / minimal symptoms', gu: 'હંમેશા ક્રિયા રોકવાનો પ્રયત્ન કરે છે', score: 0 },
          { label: 'Tries to resist most of the time', gu: 'મોટાભાગે રોકવાનો પ્રયત્ન કરે છે', score: 1 },
          { label: 'Makes some effort to resist', gu: 'થોડો પ્રયત્ન કરે છે', score: 2 },
          { label: 'Yields to almost all compulsions with some reluctance', gu: 'રોકવાનો પ્રયત્ન કર્યા વિના ક્રિયા કરી નાખે છે', score: 3 },
          { label: 'Completely and willingly yields to all compulsions', gu: 'સંપૂર્ણપણે ક્રિયાઓને આધીન થઈ જાય છે', score: 4 },
        ],
      },
      {
        q: '10. Degree of Control Over Compulsive Behavior',
        gu: 'ક્રિયાઓ પર નિયંત્રણ (કાબૂ)',
        options: [
          { label: 'Complete control', gu: 'સંપૂર્ણ કાબૂ', score: 0 },
          { label: 'Much control (able to exercise voluntary control)', gu: 'ઘણો કાબૂ, ઈચ્છાથી રોકી શકે છે', score: 1 },
          { label: 'Moderate control (can control only with difficulty)', gu: 'મધ્યમ કાબૂ, મુશ્કેલીથી રોકી શકે છે', score: 2 },
          { label: 'Little control (must be carried to completion)', gu: 'ખૂબ ઓછો કાબૂ, ક્રિયા પૂરી કરવી જ પડે', score: 3 },
          { label: 'No control (completely involuntary & overpowering)', gu: 'બિલકુલ કાબૂ નથી', score: 4 },
        ],
      },

      // 6b & INVESTIGATIONAL / GLOBAL ITEMS (11 - 19) -> Excluded from 0-40 total
      {
        q: '6b. [Excluded from Total] Compulsion-Free Interval (longest consecutive symptom-free waking hours/day)',
        gu: '[કુલ સ્કોરમાં સામેલ નથી] દિવસમાં સતત કેટલા કલાક ક્રિયાઓ કર્યા વગર રહી શકે છે',
        excludeFromTotal: true,
        options: [
          { label: 'No symptoms', gu: 'કોઈ લક્ષણો નથી', score: 0 },
          { label: 'Long (> 8 consecutive hrs/day symptom-free)', gu: '૮ કલાકથી વધુ ક્રિયા વગર રહે છે', score: 1 },
          { label: 'Moderately long (> 3 to 8 consecutive hrs/day)', gu: '૩ થી ૮ કલાક ક્રિયા વગર રહે છે', score: 2 },
          { label: 'Short (1 to 3 consecutive hrs/day)', gu: '૧ થી ૩ કલાક ક્રિયા વગર રહે છે', score: 3 },
          { label: 'Extremely short (< 1 consecutive hr/day)', gu: '૧ કલાકથી પણ ઓછો સમય', score: 4 },
        ],
      },
      {
        q: '11. [Investigational] Insight into Obsessions and Compulsions',
        gu: '[વધારાનો પ્રશ્ન] વિચારો અને ક્રિયાઓ અતાર્કિક હોવાની સમજ (Insight)',
        excludeFromTotal: true,
        options: [
          { label: '0 - Excellent insight, fully rational', gu: 'સંપૂર્ણ સમજ છે કે આ વિચારો ખોટા/વધારાના છે', score: 0 },
          { label: '1 - Good insight (acknowledges absurdity, lingering doubts)', gu: 'સારી સમજ છે પણ થોડી શંકા રહે છે', score: 1 },
          { label: '2 - Fair insight (reluctantly admits unreasonable, wavers)', gu: 'મધ્યમ સમજ, અનિચ્છાએ સ્વીકારે છે', score: 2 },
          { label: '3 - Poor insight (maintains reasonable; overvalued ideas)', gu: 'ઓછી સમજ, પોતાના વર્તનને યોગ્ય માને છે', score: 3 },
          { label: '4 - Lacks insight, delusional conviction', gu: 'બિલકુલ સમજ નથી (Delusional)', score: 4 },
        ],
      },
      {
        q: '12. [Investigational] Avoidance',
        gu: '[વધારાનો પ્રશ્ન] ડરના કારણે વસ્તુઓ, લોકો કે જગ્યાઓ ટાળવી (Avoidance)',
        excludeFromTotal: true,
        options: [
          { label: '0 - No deliberate avoidance', gu: 'કંઈ ટાળતા નથી', score: 0 },
          { label: '1 - Mild, minimal avoidance', gu: 'હળવું ટાળવાનું વલણ', score: 1 },
          { label: '2 - Moderate, some avoidance clearly present', gu: 'મધ્યમ, અમુક જગ્યા કે કામ સ્પષ્ટ ટાળે છે', score: 2 },
          { label: '3 - Severe, much avoidance prominent', gu: 'ગંભીર, ઘણી બધી બાબતો ટાળે છે', score: 3 },
          { label: '4 - Extreme, very extensive avoidance', gu: 'અતિશય ગંભીર, લગભગ બધું જ ટાળે છે', score: 4 },
        ],
      },
      {
        q: '13. [Investigational] Degree of Indecisiveness',
        gu: '[વધારાનો પ્રશ્ન] નાની-નાની બાબતોમાં નિર્ણય લેવામાં અસમર્થતા',
        excludeFromTotal: true,
        options: [
          { label: '0 - None', gu: 'નથી', score: 0 },
          { label: '1 - Mild (some trouble deciding about minor things)', gu: 'હળવી મુશ્કેલી', score: 1 },
          { label: '2 - Moderate (significant trouble with routine decisions)', gu: 'મધ્યમ, સામાન્ય નિર્ણયોમાં પણ વાર લાગે', score: 2 },
          { label: '3 - Severe (continual weighing of pros/cons on nonessentials)', gu: 'ગંભીર, સતત અવઢવમાં રહેવું', score: 3 },
          { label: '4 - Extreme (unable to make any decisions; disabling)', gu: 'અતિશય ગંભીર, કોઈ જ નિર્ણય ન લઈ શકે', score: 4 },
        ],
      },
      {
        q: '14. [Investigational] Overvalued Sense of Responsibility',
        gu: '[વધારાનો પ્રશ્ન] પોતાના કાબૂ બહારની ઘટનાઓ માટે પણ પોતાને જવાબદાર માનવું',
        excludeFromTotal: true,
        options: [
          { label: '0 - None', gu: 'નથી', score: 0 },
          { label: '1 - Mild (slight sense of over-responsibility on questioning)', gu: 'હળવી લાગણી', score: 1 },
          { label: '2 - Moderate (spontaneously stated over-responsibility)', gu: 'મધ્યમ, વધુ પડતી જવાબદારીનો ભાર રાખે', score: 2 },
          { label: '3 - Severe (deeply concerned responsible for events outside control)', gu: 'ગંભીર, અતાર્કિક રીતે પોતાને દોષી માને', score: 3 },
          { label: '4 - Extreme (delusional sense of responsibility)', gu: 'અતિશય ગંભીર / ભ્રમણાત્મક જવાબદારી', score: 4 },
        ],
      },
      {
        q: '15. [Investigational] Pervasive Slowness / Disturbance of Inertia',
        gu: '[વધારાનો પ્રશ્ન] રોજિંદા કામ શરૂ કરવામાં કે પૂરા કરવામાં અતિશય ધીમાપણું',
        excludeFromTotal: true,
        options: [
          { label: '0 - None', gu: 'નથી', score: 0 },
          { label: '1 - Mild (occasional delay in starting or finishing)', gu: 'હળવું ધીમાપણું', score: 1 },
          { label: '2 - Moderate (frequent prolongation of routine activities)', gu: 'મધ્યમ, રોજિંદા કામમાં વધુ સમય લાગે', score: 2 },
          { label: '3 - Severe (pervasive difficulty initiating/completing tasks)', gu: 'ગંભીર, કામ શરૂ કરવું ખૂબ મુશ્કેલ', score: 3 },
          { label: '4 - Extreme (unable to start/complete tasks without full assistance)', gu: 'અતિશય ગંભીર, મદદ વગર કશું ન થઈ શકે', score: 4 },
        ],
      },
      {
        q: '16. [Investigational] Pathological Doubting',
        gu: '[વધારાનો પ્રશ્ન] કામ પૂરું કર્યા પછી પણ પોતાની આંખો કે યાદશક્તિ પર શંકા થવી',
        excludeFromTotal: true,
        options: [
          { label: '0 - None', gu: 'નથી', score: 0 },
          { label: '1 - Mild (slight pathological doubt on questioning)', gu: 'હળવી શંકા', score: 1 },
          { label: '2 - Moderate (bothered by significant pathological doubt)', gu: 'મધ્યમ, વારંવાર શંકા થવી', score: 2 },
          { label: '3 - Severe (uncertainty about perceptions/memory prominent)', gu: 'ગંભીર, પોતાની ઇન્દ્રિયો પર વિશ્વાસ ન રહે', score: 3 },
          { label: '4 - Extreme (constant uncertainty; incapacitating)', gu: 'અતિશય ગંભીર ("મારું મન મારી આંખો પર વિશ્વાસ નથી કરતું")', score: 4 },
        ],
      },
      {
        q: '17. [Global] Global Severity (Interviewer judgment of overall illness severity 0–6)',
        gu: '[એકંદર મૂલ્યાંકન] બીમારીની એકંદર તીવ્રતા (૦ થી ૬)',
        excludeFromTotal: true,
        options: [
          { label: '0 - No illness', gu: 'કોઈ બીમારી નથી', score: 0 },
          { label: '1 - Slight, doubtful, transient; no impairment', gu: 'ખૂબ હળવી, કામકાજમાં અસર નથી', score: 1 },
          { label: '2 - Mild symptoms, little functional impairment', gu: 'હળવા લક્ષણો', score: 2 },
          { label: '3 - Moderate symptoms, functions with effort', gu: 'મધ્યમ લક્ષણો, મહેનતથી કામ કરે છે', score: 3 },
          { label: '4 - Moderate-Severe symptoms, limited functioning', gu: 'મધ્યમ-ગંભીર લક્ષણો', score: 4 },
          { label: '5 - Severe symptoms, functions mainly with assistance', gu: 'ગંભીર લક્ષણો, મદદની જરૂર પડે', score: 5 },
          { label: '6 - Extremely severe symptoms, completely nonfunctional', gu: 'અતિશય ગંભીર લક્ષણો', score: 6 },
        ],
      },
      {
        q: '18. [Global] Global Improvement (Since initial rating 0–6)',
        gu: '[એકંદર મૂલ્યાંકન] શરૂઆતની તપાસ પછી થયેલો સુધારો (૦ થી ૬)',
        excludeFromTotal: true,
        options: [
          { label: '0 - Very much worse', gu: 'ખૂબ જ ખરાબ થયું છે', score: 0 },
          { label: '1 - Much worse', gu: 'ઘણું ખરાબ થયું છે', score: 1 },
          { label: '2 - Minimally worse', gu: 'થોડું ખરાબ થયું છે', score: 2 },
          { label: '3 - No change', gu: 'કોઈ ફેરફાર નથી', score: 3 },
          { label: '4 - Minimally improved', gu: 'થોડો સુધારો છે', score: 4 },
          { label: '5 - Much improved', gu: 'ઘણો સુધારો છે', score: 5 },
          { label: '6 - Very much improved', gu: 'ખૂબ જ સારો સુધારો છે', score: 6 },
        ],
      },
      {
        q: '19. [Global] Reliability of Patient Information (0–3)',
        gu: '[એકંદર મૂલ્યાંકન] દર્દીએ આપેલી માહિતીની વિશ્વસનીયતા (૦ થી ૩)',
        excludeFromTotal: true,
        options: [
          { label: '0 - Excellent (no reason to suspect unreliable)', gu: 'ઉત્તમ (સંપૂર્ણ વિશ્વસનીય)', score: 0 },
          { label: '1 - Good (minor factors may affect reliability)', gu: 'સારી', score: 1 },
          { label: '2 - Fair (factors definitely reduce reliability)', gu: 'મધ્યમ', score: 2 },
          { label: '3 - Poor (very low reliability)', gu: 'નબળી (ઓછી વિશ્વસનીય)', score: 3 },
        ],
      },
    ],
    interpretations: [
      { min: 0, max: 7, level: 'Subclinical OCD (0–7)', gu: 'નહિવત / સામાન્ય', color: 'emerald', advice: 'Subclinical symptoms; routine monitoring.' },
      { min: 8, max: 15, level: 'Mild OCD (8–15)', gu: 'હળવું OCD', color: 'yellow', advice: 'ERP (Exposure & Response Prevention) CBT +/- SSRI.' },
      { min: 16, max: 23, level: 'Moderate OCD (16–23)', gu: 'મધ્યમ OCD', color: 'amber', advice: 'High-dose SSRI + structured CBT (ERP) recommended.' },
      { min: 24, max: 31, level: 'Severe OCD (24–31)', gu: 'ગંભીર OCD', color: 'orange', advice: 'Intensive SSRI + ERP; monitor functional impairment.' },
      { min: 32, max: 40, level: 'Extreme OCD (32–40)', gu: 'અતિશય ગંભીર OCD', color: 'red', advice: 'Extreme OCD; consider augmentation strategies / specialist care.' },
    ],
  },
// ==========================================================================
  // MMSE-30 (Mini-Mental State Examination - 11-Question / 30-Point Scale)
  // ==========================================================================
  {
    id: 'mmse',
    code: 'MMSE-30',
    name: 'Mini-Mental State Examination (MMSE)',
    guName: 'સંક્ષિપ્ત માનસિક સ્થિતિ પરીક્ષા (યાદશક્તિ સ્કેલ - MMSE)',
    category: 'Cognition & Dementia',
    guCategory: 'યાદશક્તિ અને ડિમેન્શિયા',
    maxScore: 30,
    instruction:
      'Higher score = Better cognition. A score of 23 or lower indicates cognitive impairment. Also note Level of Consciousness (Alert / Drowsy / Stupor / Coma).',
    guInstruction:
      'નોંધ: વધુ સ્કોર = સારી યાદશક્તિ. ૨૩ કે તેથી ઓછો સ્કોર યાદશક્તિની નબળાઈ (Cognitive Impairment) દર્શાવે છે.',
    subscaleConfig: [
      { label: 'Orientation (Q1–2)', gu: 'સમય-સ્થળ ભાન', start: 0, end: 1, max: 10 },
      { label: 'Registration (Q3)', gu: 'નોંધણી', start: 2, end: 2, max: 3 },
      { label: 'Attention & Calculation (Q4)', gu: 'ધ્યાન અને ગણતરી', start: 3, end: 3, max: 5 },
      { label: 'Recall (Q5)', gu: 'યાદશક્તિ', start: 4, end: 4, max: 3 },
      { label: 'Language & Praxis (Q6–11)', gu: 'ભાષા અને સમજ', start: 5, end: 10, max: 9 },
    ],
    items: [
      {
        q: '1. Orientation to Time: What is the (year) (season) (date) (day) (month)? [1 pt each]',
        gu: 'સમયનું ભાન: આ કયું (વર્ષ) (ઋતુ) (તારીખ) (વાર) (મહિનો) છે? [દરેકનો ૧ પોઈન્ટ]',
        options: [
          { label: '0 / 5 correct', gu: '૫ માંથી ૦ સાચા', score: 0 },
          { label: '1 / 5 correct', gu: '૫ માંથી ૧ સાચો', score: 1 },
          { label: '2 / 5 correct', gu: '૫ માંથી ૨ સાચા', score: 2 },
          { label: '3 / 5 correct', gu: '૫ માંથી ૩ સાચા', score: 3 },
          { label: '4 / 5 correct', gu: '૫ માંથી ૪ સાચા', score: 4 },
          { label: '5 / 5 correct', gu: '૫ માંથી ૫ સાચા', score: 5 },
        ],
      },
      {
        q: '2. Orientation to Place: Where are we (state) (country) (town) (hospital) (floor)? [1 pt each]',
        gu: 'સ્થળનું ભાન: આપણે કયા (રાજ્ય) (દેશ) (શહેર/ગામ) (હોસ્પિટલ) (માળ) પર છીએ? [દરેકનો ૧ પોઈન્ટ]',
        options: [
          { label: '0 / 5 correct', gu: '૫ માંથી ૦ સાચા', score: 0 },
          { label: '1 / 5 correct', gu: '૫ માંથી ૧ સાચો', score: 1 },
          { label: '2 / 5 correct', gu: '૫ માંથી ૨ સાચા', score: 2 },
          { label: '3 / 5 correct', gu: '૫ માંથી ૩ સાચા', score: 3 },
          { label: '4 / 5 correct', gu: '૫ માંથી ૪ સાચા', score: 4 },
          { label: '5 / 5 correct', gu: '૫ માંથી ૫ સાચા', score: 5 },
        ],
      },
      {
        q: '3. Registration: Name 3 objects (1 sec each), then ask patient to repeat all 3 immediately',
        gu: 'નોંધણી: ૩ વસ્તુઓના નામ બોલો (દા.ત. કેરી, ખુરશી, સિક્કો) અને દર્દીને તરત દોહરાવવા કહો',
        options: [
          { label: '0 / 3 repeated', gu: '૩ માંથી ૦ બોલ્યા', score: 0 },
          { label: '1 / 3 repeated', gu: '૩ માંથી ૧ બોલ્યા', score: 1 },
          { label: '2 / 3 repeated', gu: '૩ માંથી ૨ બોલ્યા', score: 2 },
          { label: '3 / 3 repeated', gu: '૩ માંથી ૩ બોલ્યા', score: 3 },
        ],
      },
      {
        q: '4. Attention & Calculation: Serial 7s (93, 86, 79, 72, 65) OR spell "WORLD" backward',
        gu: 'ધ્યાન અને ગણતરી: ૧૦૦ માંથી ૭ બાદ કરતા જાઓ (૯૩, ૮૬, ૭૯, ૭૨, ૬૫) અથવા ૫ અક્ષરનો શબ્દ ઊંધો બોલો',
        options: [
          { label: '0 / 5 correct', gu: '૫ માંથી ૦ સાચા', score: 0 },
          { label: '1 / 5 correct', gu: '૫ માંથી ૧ સાચો', score: 1 },
          { label: '2 / 5 correct', gu: '૫ માંથી ૨ સાચા', score: 2 },
          { label: '3 / 5 correct', gu: '૫ માંથી ૩ સાચા', score: 3 },
          { label: '4 / 5 correct', gu: '૫ માંથી ૪ સાચા', score: 4 },
          { label: '5 / 5 correct', gu: '૫ માંથી ૫ સાચા', score: 5 },
        ],
      },
      {
        q: '5. Recall: Ask for the 3 objects repeated in Question 3',
        gu: 'યાદશક્તિ: અગાઉ પૂછેલા ૩ શબ્દો (કેરી, ખુરશી, સિક્કો) ફરીથી યાદ કરીને કહેવા',
        options: [
          { label: '0 / 3 recalled', gu: '૩ માંથી ૦ યાદ આવ્યા', score: 0 },
          { label: '1 / 3 recalled', gu: '૩ માંથી ૧ યાદ આવ્યો', score: 1 },
          { label: '2 / 3 recalled', gu: '૩ માંથી ૨ યાદ આવ્યા', score: 2 },
          { label: '3 / 3 recalled', gu: '૩ માંથી ૩ યાદ આવ્યા', score: 3 },
        ],
      },
      {
        q: '6. Language - Naming: Name a pencil and a watch',
        gu: 'વસ્તુઓની ઓળખ: પેન્સિલ/પેન અને હાથઘડિયાળ બતાવીને નામ પૂછવું',
        options: [
          { label: '0 / 2 named', gu: '૨ માંથી ૦ ઓળખ્યા', score: 0 },
          { label: '1 / 2 named', gu: '૨ માંથી ૧ ઓળખ્યું', score: 1 },
          { label: '2 / 2 named', gu: '૨ માંથી ૨ ઓળખ્યા', score: 2 },
        ],
      },
      {
        q: '7. Language - Repetition: Repeat "No ifs, ands, or buts"',
        gu: 'વાક્યનું પુનરાવર્તન: "કોઈ અગર મગર નહીં" ("No ifs, ands, or buts") બોલાવવું',
        options: [
          { label: '0 - Incorrect', gu: 'ખોટું', score: 0 },
          { label: '1 - Correct', gu: 'સાચું', score: 1 },
        ],
      },
      {
        q: '8. Language - 3-Stage Command: "Take a paper in your hand, fold it in half, and put it on the floor"',
        gu: '૩ તબક્કાના આદેશનું પાલન: "કાગળ તમારા હાથમાં લો, તેને અડધો વાળો, અને જમીન પર મૂકો"',
        options: [
          { label: '0 / 3 stages followed', gu: '૩ માંથી ૦ સૂચના પાળી', score: 0 },
          { label: '1 / 3 stages followed', gu: '૩ માંથી ૧ સૂચના પાળી', score: 1 },
          { label: '2 / 3 stages followed', gu: '૩ માંથી ૨ સૂચના પાળી', score: 2 },
          { label: '3 / 3 stages followed', gu: '૩ માંથી ૩ સૂચના પાળી', score: 3 },
        ],
      },
      {
        q: '9. Language - Reading: Read and obey "CLOSE YOUR EYES"',
        gu: 'વાંચન: "તમારી આંખો બંધ કરો" વાંચીને તે મુજબ આંખો બંધ કરવી',
        options: [
          { label: '0 - Incorrect', gu: 'ખોટું', score: 0 },
          { label: '1 - Correct', gu: 'સાચું', score: 1 },
        ],
      },
      {
        q: '10. Language - Writing: Write a complete meaningful sentence',
        gu: 'લેખન: કોઈ એક સંપૂર્ણ અર્થપૂર્ણ વાક્ય લખવું',
        options: [
          { label: '0 - Incorrect', gu: 'ખોટું', score: 0 },
          { label: '1 - Correct', gu: 'સાચું', score: 1 },
        ],
      },
      {
        q: '11. Visuospatial - Copying: Copy the intersecting pentagons design shown',
        gu: 'નકલ કરવી: આપેલ બે જોડાયેલા પંચકોણની આકૃતિની નકલ કરવી',
        options: [
          { label: '0 - Incorrect', gu: 'ખોટું', score: 0 },
          { label: '1 - Correct', gu: 'સાચું', score: 1 },
        ],
      },
      {
        q: '12. [Clinical Observation - Excluded from Total] Level of Consciousness',
        gu: '[કુલ સ્કોરમાં સામેલ નથી] દર્દીની સભાનતાનું સ્તર (Level of Consciousness)',
        excludeFromTotal: true,
        options: [
          { label: 'Alert', gu: 'સંપૂર્ણ સભાન (Alert)', score: 0 },
          { label: 'Drowsy', gu: 'સુસ્ત / ઘેનમાં (Drowsy)', score: 1 },
          { label: 'Stupor', gu: 'અર્ધબેભાન (Stupor)', score: 2 },
          { label: 'Coma', gu: 'બેભાન (Coma)', score: 3 },
        ],
      },
    ],
    interpretations: [
      { min: 24, max: 30, level: 'Normal Cognition (24–30)', gu: 'સામાન્ય યાદશક્તિ', color: 'emerald', advice: 'No cognitive impairment detected on MMSE.' },
      { min: 18, max: 23, level: 'Mild Cognitive Impairment (≤23 Cutoff)', gu: 'હળવી યાદશક્તિની નબળાઈ', color: 'amber', advice: 'Score ≤23 indicates cognitive impairment; screen for depression (pseudodementia), B12/TSH, and neuroimaging.' },
      { min: 10, max: 17, level: 'Moderate Cognitive Impairment (10–17)', gu: 'મધ્યમ ડિમેન્શિયા', color: 'orange', advice: 'Moderate cognitive impairment; evaluate for Donepezil/Memantine & caregiver education.' },
      { min: 0, max: 9, level: 'Severe Cognitive Impairment (<10)', gu: 'ગંભીર ડિમેન્શિયા', color: 'red', advice: 'Severe cognitive impairment; safety supervision & full ADL assistance.' },
    ],
  },
];
