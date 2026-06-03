import { useMemo, useState, type CSSProperties } from 'react'
import './App.css'

type WorkflowStep = {
  id: string
  title: string
  short: string
  x: number
  y: number
  color: string
  business: string
  tools: string[]
  output: string
  risk: string
  snippet: string
}

const workflowSteps: WorkflowStep[] = [
  {
    id: 'intake',
    title: 'Business Intake',
    short: 'Define the job',
    x: 10,
    y: 56,
    color: '#56d9ff',
    business:
      'The workflow starts with a real business request: classify a support ticket, qualify a lead, summarize a meeting, or draft a report.',
    tools: ['Forms', 'CRM', 'Slack', 'Docs'],
    output: 'A structured request with owner, goal, constraints, and success criteria.',
    risk: 'A vague request creates vague automation. This step forces the business context into the system.',
    snippet: `const request = normalize({
  channel: "support",
  goal: "triage_priority",
  customerTier: "enterprise"
})`,
  },
  {
    id: 'context',
    title: 'Context Retrieval',
    short: 'Collect evidence',
    x: 27,
    y: 28,
    color: '#8eea9f',
    business:
      'The workflow finds the useful background: policies, account history, product docs, pricing rules, or previous conversations.',
    tools: ['Vector DB', 'Knowledge Base', 'SQL', 'Search'],
    output: 'A compact evidence pack the model can use without guessing.',
    risk: 'Retrieval prevents hallucination by grounding the model in company material.',
    snippet: `const context = await retrieve({
  query: request.goal,
  sources: ["policies", "crm", "tickets"],
  limit: 6
})`,
  },
  {
    id: 'reason',
    title: 'Model Reasoning',
    short: 'Think with rules',
    x: 48,
    y: 50,
    color: '#ffe27a',
    business:
      'The LLM transforms the request and context into a decision, draft, summary, recommendation, or next-best action.',
    tools: ['LLM', 'Prompt', 'Schema', 'Memory'],
    output: 'A structured model response with reasoning artifacts and confidence signals.',
    risk: 'Models are powerful pattern engines, so the prompt and output schema keep the result usable.',
    snippet: `const answer = await model.generate({
  system: workflowPolicy,
  input: { request, context },
  schema: TriageDecision
})`,
  },
  {
    id: 'tools',
    title: 'Tool Execution',
    short: 'Take action',
    x: 66,
    y: 24,
    color: '#ff9e64',
    business:
      'If the model decides an action is needed, the workflow calls approved tools: create a task, update a CRM field, send a draft, or query live data.',
    tools: ['APIs', 'Functions', 'Agents', 'Automations'],
    output: 'Business systems updated through controlled, logged operations.',
    risk: 'Tool access must be scoped. The system should know what it can and cannot change.',
    snippet: `await tools.crm.updateLead({
  id: request.accountId,
  nextAction: answer.nextAction,
  confidence: answer.confidence
})`,
  },
  {
    id: 'review',
    title: 'Human Review',
    short: 'Approve or adjust',
    x: 79,
    y: 60,
    color: '#f777c8',
    business:
      'Important workflows give humans a clean approval surface before the action reaches a customer, finance system, or legal record.',
    tools: ['Inbox', 'Approval UI', 'Audit Log', 'Escalation'],
    output: 'Accepted, edited, rejected, or escalated work with accountability.',
    risk: 'Human-in-the-loop is not a weakness. It is how businesses keep judgment where it belongs.',
    snippet: `const approved = await approvals.request({
  reviewer: "ops-lead",
  summary: answer.summary,
  proposedAction: answer.nextAction
})`,
  },
  {
    id: 'measure',
    title: 'Measure & Improve',
    short: 'Learn from results',
    x: 92,
    y: 36,
    color: '#b9f7ff',
    business:
      'The workflow records outcomes so leaders can see time saved, quality improved, risks reduced, and where the AI needs tuning.',
    tools: ['Evals', 'Analytics', 'Dashboards', 'Tracing'],
    output: 'Metrics, traces, feedback, and examples for the next iteration.',
    risk: 'Without measurement, an AI workflow is a demo. With measurement, it becomes an operating system for improvement.',
    snippet: `trackWorkflowRun({
  id: run.id,
  outcome: "resolved",
  minutesSaved: 18,
  reviewerEdits: 1
})`,
  },
]

const businessTranslations = [
  ['Prompt', 'The instructions and business rules the AI follows.'],
  ['Retrieval', 'Giving the AI relevant company knowledge before it answers.'],
  ['Tool Call', 'A safe API action the workflow is allowed to perform.'],
  ['Evaluation', 'A quality check that measures whether the workflow is improving.'],
  ['Trace', 'A replayable record of each decision, input, and output.'],
]

const outcomes = [
  { label: 'Cycle time', value: '68%', detail: 'faster handoff from request to approved action' },
  { label: 'Manual load', value: '41h', detail: 'saved per team each month in repetitive triage' },
  { label: 'Consistency', value: '92%', detail: 'policy-aligned outputs across reviewed runs' },
]

function App() {
  const [activeId, setActiveId] = useState(workflowSteps[2].id)
  const activeIndex = workflowSteps.findIndex((step) => step.id === activeId)
  const activeStep = workflowSteps[activeIndex] ?? workflowSteps[0]
  const assetBase = import.meta.env.BASE_URL

  const pathPoints = useMemo(
    () => workflowSteps.map((step) => `${step.x},${step.y}`).join(' '),
    [],
  )

  return (
    <main>
      <header className="site-header" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="AI Workflow Lifecycle home">
          <span className="brand-mark" aria-hidden="true">
            <span />
          </span>
          <span>AI Workflow Lifecycle</span>
        </a>
        <nav>
          <a href="#lifecycle">Lifecycle</a>
          <a href="#tools">Tools</a>
          <a href="#code-lens">Code Lens</a>
          <a href="#outcomes">Outcomes</a>
          <a href="https://github.com/MohamadKanso/ai-workflow-lifecycle" target="_blank">
            GitHub
          </a>
        </nav>
      </header>

      <section className="hero-section" id="top">
        <div className="hero-copy">
          <h1>AI Workflow Lifecycle</h1>
          <p>
            A visual open-source demo that teaches non-technical teams how AI moves from
            business request to grounded context, model reasoning, tool execution, human
            review, and measurable outcomes.
          </p>
          <div className="hero-actions">
            <a className="primary-action" href="#lifecycle">
              Run the Demo
              <span aria-hidden="true">↘</span>
            </a>
            <a className="secondary-action" href="#code-lens">
              View Source Logic
            </a>
          </div>
          <div className="signal-strip" aria-label="Workflow health metrics">
            {outcomes.map((outcome) => (
              <div key={outcome.label}>
                <strong>{outcome.value}</strong>
                <span>{outcome.label}</span>
              </div>
            ))}
          </div>
        </div>

        <section className="workflow-stage" id="lifecycle" aria-label="Interactive AI workflow map">
          <div className="stage-orbit" aria-hidden="true" />
          <svg className="workflow-map" viewBox="0 0 100 80" role="img" aria-label="AI workflow lifecycle path">
            <defs>
              <filter id="glow">
                <feGaussianBlur stdDeviation="1.4" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <linearGradient id="pathGradient" x1="0" x2="1">
                <stop offset="0%" stopColor="#56d9ff" />
                <stop offset="35%" stopColor="#8eea9f" />
                <stop offset="65%" stopColor="#ffe27a" />
                <stop offset="100%" stopColor="#f777c8" />
              </linearGradient>
            </defs>
            <polyline className="workflow-path shadow-path" points={pathPoints} />
            <polyline className="workflow-path live-path" points={pathPoints} />
            <circle className="packet packet-one" r="1.3" />
            <circle className="packet packet-two" r="1" />
            {workflowSteps.map((step, index) => (
              <g key={step.id}>
                <circle
                  className={`node-halo ${activeId === step.id ? 'is-active' : ''}`}
                  cx={step.x}
                  cy={step.y}
                  r="5.6"
                  style={{ color: step.color }}
                />
                <foreignObject x={step.x - 9} y={step.y - 9} width="18" height="18">
                  <button
                    className={`node-button ${activeId === step.id ? 'is-active' : ''}`}
                    style={{ '--node-color': step.color } as CSSProperties}
                    type="button"
                    onClick={() => setActiveId(step.id)}
                    aria-label={`Select ${step.title}`}
                  >
                    {index + 1}
                  </button>
                </foreignObject>
                <text
                  className={`node-label ${activeId === step.id ? 'is-active' : ''}`}
                  x={step.x}
                  y={step.y + 13}
                  textAnchor="middle"
                >
                  {step.short}
                </text>
              </g>
            ))}
          </svg>

          <div className="stage-panel">
            <div className="panel-heading">
              <span style={{ background: activeStep.color }} />
              <p>{activeStep.short}</p>
            </div>
            <h2>{activeStep.title}</h2>
            <p>{activeStep.business}</p>
            <div className="tool-row">
              {activeStep.tools.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
            <div className="panel-output">
              <span>Output</span>
              <p>{activeStep.output}</p>
            </div>
          </div>
        </section>
      </section>

      <section className="journey-section" id="tools">
        <div className="section-title">
          <h2>Explore the Journey</h2>
          <p>
            Each stage has a business purpose, a technical mechanism, and a governance
            question. Select a step above or scan the lifecycle below.
          </p>
        </div>
        <div className="journey-grid">
          {workflowSteps.map((step, index) => (
            <button
              type="button"
              key={step.id}
              className={`journey-card ${activeId === step.id ? 'is-active' : ''}`}
              onClick={() => setActiveId(step.id)}
            >
              <span className="card-index" style={{ color: step.color }}>
                0{index + 1}
              </span>
              <h3>{step.title}</h3>
              <p>{step.risk}</p>
            </button>
          ))}
        </div>
      </section>

      <section className="translation-section">
        <div className="translation-visual" aria-hidden="true">
          <div className="translator-core">
            <span>BUSINESS</span>
            <strong>AI</strong>
            <span>ENGINEERING</span>
          </div>
          <div className="translator-beam beam-a" />
          <div className="translator-beam beam-b" />
          <div className="translator-beam beam-c" />
        </div>
        <div>
          <div className="section-title compact">
            <h2>Business Translation</h2>
            <p>
              The demo avoids jargon dumps. It translates AI engineering concepts into the
              language executives, operators, and clients actually use.
            </p>
          </div>
          <div className="translation-list">
            {businessTranslations.map(([term, meaning]) => (
              <div className="translation-row" key={term}>
                <strong>{term}</strong>
                <span>{meaning}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="code-section" id="code-lens">
        <div className="code-copy">
          <h2>Code Lens</h2>
          <p>
            Recruiters can see that this is not just a pretty diagram. Every stage maps to
            the kind of orchestration logic used in real AI products.
          </p>
          <div className="code-controls" aria-label="Select code snippet">
            {workflowSteps.map((step) => (
              <button
                type="button"
                key={step.id}
                className={activeId === step.id ? 'is-active' : ''}
                onClick={() => setActiveId(step.id)}
              >
                {step.title}
              </button>
            ))}
          </div>
        </div>
        <div className="code-window">
          <div className="window-bar">
            <span />
            <span />
            <span />
            <p>workflow/{activeStep.id}.ts</p>
          </div>
          <pre>
            <code>{activeStep.snippet}</code>
          </pre>
        </div>
      </section>

      <section className="outcomes-section" id="outcomes">
        <div className="section-title">
          <h2>Why It Matters</h2>
          <p>
            AI workflows become valuable when they compress repetitive work, preserve
            expert judgment, and leave a measurable trail.
          </p>
        </div>
        <div className="outcome-grid">
          {outcomes.map((outcome) => (
            <article key={outcome.label}>
              <strong>{outcome.value}</strong>
              <h3>{outcome.label}</h3>
              <p>{outcome.detail}</p>
            </article>
          ))}
        </div>
        <div className="storyboard">
          <img
            src={`${assetBase}ai-workflow-concept.png`}
            alt="Generated visual concept for the AI workflow lifecycle demo"
          />
          <div>
            <h3>Visual storyboard included</h3>
            <p>
              This generated concept asset is kept in the repository to show the design
              direction behind the final interactive implementation.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
