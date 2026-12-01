import { ServiceHero, Build } from './ServicePage.jsx'
import Projects from '../components/Projects.jsx'
import Process from '../components/Process.jsx'
import Faq from '../components/Faq.jsx'

const BUILD = [
  ['ui:trending-up', 'Predictive models', 'Prices, demand or risk, each model tested on data held back.'],
  ['ui:tags', 'Classification models', 'Labels for messages, documents or products, like our spam filter.'],
  ['ui:chart-line', 'Data analysis and reports', 'Analysis of your own records, written up as advice with charts.'],
  ['ui:message-square', 'AI assistants for your documents', 'Answers to staff questions from your tables and documents.'],
  ['ui:network', 'Clustering models', 'Customer groups, and product listings matched across shops.'],
  ['ui:workflow', 'Data pipelines', 'The cleaning and loading that keep a model on fresh data.'],
]

// your data into a model and out as results, drawn with the tools the notebooks use (kit diagram, bowtie layout)
const PIPELINE = {"layout": "bowtie", "alt": "Excel sheets, ERP exports and sensor logs go into a model built in scikit-learn, which gives predictions, labels and reports charted in Matplotlib.", "sources": [{"label": "Excel sheets", "icon": "xlsx", "sub": "Sales and stock"}, {"label": "ERP exports", "icon": "ui:database", "sub": "Orders"}, {"label": "Sensor logs", "icon": "ui:activity", "sub": "Machines"}], "core": {"label": "scikit-learn", "icon": "scikitlearn"}, "targets": [{"label": "Predictions", "icon": "ui:trending-up", "sub": "Demand, prices"}, {"label": "Labels", "icon": "ui:tags", "sub": "Mail, documents"}, {"label": "Reports", "icon": "matplotlib-icon", "sub": "Matplotlib charts"}]}

const FAQ = [
  ['Can we read your past AI work?', 'Yes. Seven projects are public on GitHub, each as a notebook from the question to the score.'],
  ['Can you work with a small dataset?', 'Yes. One of our public projects fits a multivariate regression to 381 employee records.'],
  ['Which tools do your AI projects use?', 'Python, with pandas, NumPy, scikit-learn, Matplotlib, seaborn and Jupyter notebooks.'],
  ['Can a model run inside our own software?', 'Yes. We can build the model into an app, an ERP or a tablet app on your floor, whether we or others made it.'],
]

export default function AiData() {
  return (
    <>
      <ServiceHero
        h1="AI, machine learning and data science"
        lead="We take your spreadsheets and exports to a tested model or a clear report, written in Python. Seven past projects are open to read on GitHub."
        figure="fit"
        layout="right"
        title={<><span className="nb-in">&gt;&gt;&gt;</span> model.fit(readings)</>}
      >
        <dl className="nb-stats">
          <div><dt>Public notebooks</dt><dd>7</dd></div>
          <div><dt>Spam filter accuracy</dt><dd>97.1%</dd></div>
          <div><dt>Truck trips analysed</dt><dd>6,880</dd></div>
        </dl>
      </ServiceHero>
      <Projects />
      <Build
        h2="What we build with your data"
        items={BUILD}
        aside={
          <div className="span-6 start-7 panel pc-ground build__panel build__panel--dg">
            <div className="dg" data-diagram={JSON.stringify(PIPELINE)} data-dg-still="" />
          </div>
        }
      />
      <Process />
      <Faq items={FAQ} />
    </>
  )
}
