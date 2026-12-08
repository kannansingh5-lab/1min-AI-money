import {
  CONS_LIST,
  PROS_LIST,
  QUIZ_STEPS,
  STITCH_IMAGES,
  SUMMARY_TABLE_ROWS,
} from '../data/reviewData';
import { ResilientImage } from './ResilientImage';

export function EditorialSections() {
  return (
    <>
      {/* Quick Verdict & At-a-Glance Summary Table */}
      <section className="py-7" id="verdict">
        <div className="w-full max-w-[1120px] mx-auto px-5">
          <h2 className="m-0 mb-3.5 text-[clamp(1.35rem,2.2vw,1.75rem)] leading-[1.25] tracking-[-0.01em] font-bold text-[#f1f5f9]">
            Quick Verdict &amp; At-a-Glance Summary
          </h2>
          <p className="m-0 mb-4 text-[#cbd5e1]">
            The{' '}
            <strong className="text-[#f1f5f9]">
              Build Your AI Income Machine — Free 2-Minute Builder
            </strong>{' '}
            is a guided segmentation quiz hosted through JVZoo. Rather than dropping beginners into
            an overwhelming dashboard of prompts and software subscriptions, it asks a handful of
            goal-oriented questions and routes you toward a single AI workflow track. As a free
            diagnostic and starting point, it is useful for narrowing your focus—provided you treat
            it as a structured starting map rather than an automated income button.
          </p>

          <div className="overflow-x-auto rounded-[14px] border border-slate-400/20 bg-[#111833] shadow-[0_18px_40px_-18px_rgba(2,6,23,0.75)]">
            <table className="w-full border-collapse text-left text-[0.94rem]">
              <thead>
                <tr>
                  <th
                    scope="col"
                    className="w-[28%] px-4 py-3.5 border-b border-slate-400/20 text-[#f1f5f9] font-bold bg-[#161f42]/65 align-top"
                  >
                    Evaluation Criteria
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3.5 border-b border-slate-400/20 text-[#f1f5f9] font-bold bg-[#161f42]/65 align-top"
                  >
                    SmartBuzz Review Summary
                  </th>
                </tr>
              </thead>
              <tbody>
                {SUMMARY_TABLE_ROWS.map((row, idx) => {
                  const isLast = idx === SUMMARY_TABLE_ROWS.length - 1;
                  const borderClass = isLast ? '' : 'border-b border-slate-400/20';
                  return (
                    <tr key={row.criteria}>
                      <th
                        scope="row"
                        className={`w-[28%] px-4 py-3.5 ${borderClass} text-[#f1f5f9] font-bold bg-[#161f42]/65 align-top`}
                      >
                        {row.criteria}
                      </th>
                      <td className={`px-4 py-3.5 ${borderClass} text-[#cbd5e1] align-top`}>
                        {row.summary}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Step-by-Step Breakdown */}
      <section className="py-7" id="how-it-works">
        <div className="w-full max-w-[1120px] mx-auto px-5">
          <h2 className="m-0 mb-3.5 text-[clamp(1.35rem,2.2vw,1.75rem)] leading-[1.25] tracking-[-0.01em] font-bold text-[#f1f5f9]">
            How the 2-Minute AI Builder Quiz Works
          </h2>
          <p className="m-0 mb-4 text-[#cbd5e1]">
            Most aspiring AI builders stall because they try to learn ten tools at once. The
            2-Minute Builder funnel addresses this by using a short intake flow to segment your goals
            before showing you a recommended path. Here is what happens step by step:
          </p>

          <ResilientImage
            src={STITCH_IMAGES.mobileWorkflow.src}
            alt={STITCH_IMAGES.mobileWorkflow.alt}
            variant={STITCH_IMAGES.mobileWorkflow.variant}
            className="my-4 mb-5"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            {QUIZ_STEPS.map((item) => (
              <article
                key={item.step}
                className="bg-[#111833] border border-slate-400/20 rounded-[14px] p-5"
              >
                <span className="inline-block text-[0.78rem] font-bold text-[#fb923c] bg-orange-400/12 border border-orange-400/28 px-2.5 py-0.5 rounded-full mb-2.5">
                  {item.step}
                </span>
                <h3 className="m-0 mb-2 text-[1.05rem] font-bold text-[#f1f5f9]">{item.title}</h3>
                <p className="m-0 text-[0.92rem] text-[#cbd5e1]">{item.description}</p>
              </article>
            ))}
          </div>

          <h3 className="mt-5.5 mb-2 text-[1.12rem] font-bold text-[#38bdf8]">
            Who This AI Funnel Is Best For
          </h3>
          <p className="m-0 text-[#cbd5e1]">
            This builder is best suited for beginners and busy solo operators who want decision
            fatigue removed. If you already run custom Python automations or manage multi-channel ad
            agencies, the quiz will feel introductory. However, if you have been stuck researching
            AI side-hustle ideas without shipping a single landing page or lead magnet, the 2-minute
            structure helps you pick one lane and move into action.
          </p>
        </div>
      </section>

      {/* Realistic Expectations vs. Common Pitfalls & Pros/Cons */}
      <section className="py-7" id="pros-cons">
        <div className="w-full max-w-[1120px] mx-auto px-5">
          <h2 className="m-0 mb-3.5 text-[clamp(1.35rem,2.2vw,1.75rem)] leading-[1.25] tracking-[-0.01em] font-bold text-[#f1f5f9]">
            Realistic Expectations vs. Common Pitfalls
          </h2>
          <p className="m-0 mb-4 text-[#cbd5e1]">
            AI tools accelerate drafting, outlining, and repetitive formatting, but they do not
            replace market demand or distribution. The biggest pitfall we see among new buyers is
            assuming that finishing a funnel quiz or buying a template pack automatically generates
            traffic. To get value from any AI income workflow, you still need to publish helpful
            content, test your call-to-action, and follow up consistently with subscribers.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5.5">
            <div className="bg-[#111833] border border-slate-400/20 rounded-[14px] p-4.5 sm:p-6 shadow-[0_18px_40px_-18px_rgba(2,6,23,0.75)]">
              <h3 className="m-0 mb-3 text-[1.12rem] font-bold text-[#34d399]">Key Pros</h3>
              <ul className="m-0 pl-5 text-[#cbd5e1] space-y-2.5 list-disc">
                {PROS_LIST.map((item) => (
                  <li key={item.lead}>
                    <strong className="text-[#f1f5f9]">{item.lead}</strong> {item.body}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#111833] border border-slate-400/20 rounded-[14px] p-4.5 sm:p-6 shadow-[0_18px_40px_-18px_rgba(2,6,23,0.75)]">
              <h3 className="m-0 mb-3 text-[1.12rem] font-bold text-[#fb923c]">
                Important Considerations
              </h3>
              <ul className="m-0 pl-5 text-[#cbd5e1] space-y-2.5 list-disc">
                {CONS_LIST.map((item) => (
                  <li key={item.lead}>
                    <strong className="text-[#f1f5f9]">{item.lead}</strong> {item.body}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
