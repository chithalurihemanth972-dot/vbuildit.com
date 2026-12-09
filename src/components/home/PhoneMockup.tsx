import { CheckCheck } from 'lucide-react';

type Bubble = { from: 'student' | 'us'; text: string; time: string };

// Illustration of the quote flow: the form's message, then our reply.
const CHAT: Bubble[] = [
  {
    from: 'student',
    text:
      'Hi VBuildIt team, I want a quotation for a project.\n\nName: Ravi\nCollege: JNTU Hyderabad\nBranch: CSE\n\nProject name: Face recognition attendance\nDetails: Web dashboard + monthly report',
    time: '10:02',
  },
  {
    from: 'us',
    text: 'Hi Ravi! Got your project details. Code, report, PPT and viva prep included. Here is your quote — delivery in 6 days.',
    time: '10:05',
  },
  { from: 'student', text: 'Done, let’s start 👍', time: '10:06' },
];

export const PhoneMockup = () => (
  <div
    role="img"
    aria-label="A WhatsApp chat where a student sends their details and VBuildIt replies with a quote"
    className="w-[250px] rounded-[42px] border-[9px] border-ink bg-ink shadow-[0_40px_60px_-30px_rgba(0,0,0,0.55)] sm:w-[290px]"
  >
    <div className="overflow-hidden rounded-[33px] bg-[#efeae2]">
      <div className="flex items-center gap-2.5 bg-teal px-4 pb-3 pt-5 text-white">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white p-1">
          <img src="/logo-mark.png" alt="" width={195} height={192} className="h-full w-full object-contain" />
        </span>
        <span className="leading-tight">
          <span className="block text-[13px] font-bold">VBuildIt</span>
          <span className="block text-[10px] opacity-80">online</span>
        </span>
      </div>

      <div className="flex h-[370px] flex-col sm:h-[400px] justify-end gap-2 px-3 py-4" aria-hidden="true">
        {CHAT.map((b, i) => (
          <div
            key={i}
            className={`max-w-[85%] whitespace-pre-line rounded-xl px-3 py-2 text-[11.5px] leading-snug text-ink shadow-sm ${
              b.from === 'student' ? 'self-end rounded-tr-sm bg-[#d9fdd3]' : 'self-start rounded-tl-sm bg-white'
            }`}
          >
            {b.text}
            <span className="mt-1 flex items-center justify-end gap-1 text-[9px] text-muted">
              {b.time}
              {b.from === 'student' && <CheckCheck size={11} className="text-[#53bdeb]" />}
            </span>
          </div>
        ))}
      </div>
    </div>
  </div>
);
