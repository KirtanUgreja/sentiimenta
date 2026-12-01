import { Html } from './shared.jsx'
import { GITHUB_REPO } from './links.js'
import { notebookWindow, notebookCode } from './fragments.js'

// app-frame: the studio's real work, big, in one window: the open notebook's cells beside its code
export default function Projects() {
  return (
    <section className="section" id="projects" aria-labelledby="projects-h">
      <div className="wrap">
        <div className="grid grid--top">
          <h2 id="projects-h" className="span-5">Seven projects with public notebooks</h2>
          <div className="span-6 start-7 stack-4">
            <p className="t-lead">
              Each notebook runs from the question to the data, the models and the score.
              This one sorts 5,572 text messages into spam and normal mail.
            </p>
            <p><a className="link" href={`${GITHUB_REPO}/blob/main/05_Email_spam_detection/main.ipynb`}>Read the spam notebook on GitHub</a></p>
          </div>
        </div>
        <div
          className="ui app fill"
          role="img"
          aria-label="The spam filter notebook: ten steps from loading 5,572 messages to scoring three models, beside the Python code that compares a decision tree, k-nearest neighbours and logistic regression"
          data-ui-pause-host=""
        >
          <Html className="app__pane app__pane--list" html={notebookWindow} />
          <Html className="app__pane app__pane--open" data-ui-loop="" html={notebookCode} />
        </div>
      </div>
    </section>
  )
}
