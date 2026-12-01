// Kit fragments (assets/ui/<name>/fragment.html) rewritten to Sentllmenta AI's own work. Every name and
// number comes from the public notebooks and data in github.com/itechdp/InferUSA-Data.

const SEARCH = `<span class="ui-win__search" aria-hidden="true"><svg class="ui-icon" viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/></svg><span class="ui-win__ph">Search</span><span class="ui-kbd">/</span></span>`

const PROJECTS = [
  ['01', 'Satisfaction'], ['02', 'Kate'], ['03', 'Attrition'], ['04', 'Trucks'],
  ['05', 'Spam'], ['06', 'Houses'], ['07', 'Products'],
]

const CELLS = [
  ['Py', 1, 'Load the data', '5,572 messages, 2 columns', 'done', 7],
  ['Py', 3, 'Count the labels', '4,825 normal, 747 spam', 'done', 15],
  ['Py', 4, 'Clean the text', 'Links, tags and emoji removed', 'done', 22],
  ['Py', 2, 'Turn words into numbers', 'TF-IDF, 2,000 features', 'done', 25],
  ['Py', 5, 'Balance the classes', 'SMOTE, 9,650 rows', 'done', 27],
  ['Py', 1, 'Hold back a test set', '7,720 to train, 1,930 to test', 'done', 35],
  ['Py', 3, 'Compare three models', 'Three-fold cross-validation', 'open', 40],
  ['Py', 4, 'Score on the test set', '1,930 messages never seen', 'open', 44],
  ['Md', 2, 'Write the report', 'Precision, recall and F1', 'open', 46],
  ['Md', 5, 'Note the risks', 'What a wrong label costs', 'open', 48],
]

// the list pane of the app frame: the open notebook's cells, the studio's seven projects in the sidebar
export const notebookWindow = `
<div class="ui ui-panel ui-win" data-ui="window" data-open="Queued" data-work="Running" data-done="Ran">
  <div class="ui-win__bar">
    <span class="ui-dots" aria-hidden="true"><i></i><i></i><i></i></span>
    <span class="ui-win__crumb"><img class="ui-brand ic-ink" src="/assets/icons/github.svg" alt="" width="14" height="14" loading="lazy">InferUSA-Data <i>/</i> <b>main.ipynb</b></span>
    <span class="ui-spacer"></span>
    ${SEARCH}
  </div>
  <div class="ui-win__body">
    <nav class="ui-win__side" aria-hidden="true">
      <span class="ui-win__label">Projects</span>
      ${PROJECTS.map(([n, name]) => `<span class="ui-win__nav${name === 'Spam' ? ' is-on' : ''}"><span class="ui-win__hash">${n}</span>${name}</span>`).join('\n      ')}
    </nav>
    <div class="ui-win__main">
      <div class="ui-win__cols" aria-hidden="true"><span>Step</span><span>Result</span><span>Status</span><span>Cell</span></div>
      <ul class="ui-win__rows">
        ${CELLS.map(([kind, tone, who, sub, st, cell]) => `<li class="ui-win__row" data-row><span class="ui-avatar" data-tone="${tone}">${kind}</span><span class="ui-win__who">${who}</span><span class="ui-win__sub">${sub}</span><span class="ui-win__st${st === 'done' ? ' is-done' : ''}" data-st>${st === 'done' ? 'Ran' : 'Queued'}</span><span class="ui-win__age">${cell}</span></li>`).join('\n        ')}
      </ul>
    </div>
  </div>
</div>`

const ln = (n, html, extra = '') => `<span class="ui-code__ln"${extra} data-n="${n}">${html}</span>`
const s = t => `<span class="n">'${t}'</span>`

// the open pane: the notebook's modelling code, condensed from cells 25 to 46 of 05_Email_spam_detection
export const notebookCode = `
<div class="ui ui-panel ui-code" data-ui="code">
  <div class="ui-code__tabs">
    <span class="ui-code__tab is-on"><i class="ui-code__lang">PY</i>main.ipynb</span>
    <span class="ui-code__tab"><i class="ui-code__lang">CSV</i>spam.csv</span>
    <span class="ui-spacer"></span>
    <span class="ui-chip ui-chip--plain ui-code__chip" data-code-chip>Cell 40</span>
  </div>
  <pre class="ui-code__pre"><code>${[
    ln(1, `vectorizer = <span class="f">TfidfVectorizer</span>(max_features=<span class="n">2000</span>, stop_words=${s('english')})`),
    ln(2, `X = vectorizer.<span class="f">fit_transform</span>(df[${s('cleaned_text')}]).<span class="f">toarray</span>()`),
    ln(3, ' '),
    ln(4, `smote = <span class="f">SMOTE</span>(random_state=<span class="n">42</span>)`),
    ln(5, `X, y = smote.<span class="f">fit_resample</span>(X, df[[${s('Category')}]])`, ' data-note="SMOTE adds spam examples until both classes hold 4,825."'),
    ln(6, ' '),
    ln(7, `X_train, X_test, y_train, y_test = <span class="f">train_test_split</span>(`),
    ln(8, `    X, y, test_size=<span class="n">0.2</span>, random_state=<span class="n">42</span>)`),
    ln(9, ' '),
    ln(10, `tree_clf = <span class="f">DecisionTreeClassifier</span>()`),
    ln(11, `knn_clf = <span class="f">KNeighborsClassifier</span>()`),
    ln(12, `log_clf = <span class="f">LogisticRegression</span>()`),
    ln(13, ' '),
    `<span class="ui-code__ln is-mark" data-n="14"><span class="k">for</span> clf <span class="k">in</span> (tree_clf, knn_clf, log_clf):</span>`,
    ln(15, `    score = <span class="f">cross_val_score</span>(clf, X_train, y_train, cv=<span class="n">3</span>)`),
    ln(16, `    <span class="f">print</span>(clf.__class__.__name__, score.<span class="f">mean</span>())`),
    ln(17, ' '),
    ln(18, `<span class="c"># DecisionTreeClassifier 0.968</span>`),
    ln(19, `<span class="c"># KNeighborsClassifier   0.768</span>`),
    ln(20, `<span class="c"># LogisticRegression     0.954</span>`),
    ln(21, ' '),
    ln(22, `tree_clf.<span class="f">fit</span>(X_train, y_train)`, ' data-note="Kept: the decision tree, 97.1% right on 1,930 test messages."'),
    ln(23, `<span class="f">print</span>(<span class="f">classification_report</span>(y_test, tree_clf.<span class="f">predict</span>(X_test)))`),
    ln(24, `<span class="c"># accuracy 0.97 on 1,930 messages</span>`),
  ].join('\n')}</code></pre>
  <div class="ui-code__hint" data-code-hint><span class="ui-dot"></span><span data-code-text>Three models, scored on the same three folds.</span></div>
</div>`

// services card 2 (machine learning): the house price pipeline as a lanes diagram, one input, one core,
// the three models it compared (06_House_Price)
export const lanesHouses = JSON.stringify({
  layout: 'lanes',
  alt: 'The house sales file goes through one preprocessing pipeline, then into three models trained side by side: linear regression, a random forest and a decision tree.',
  input: { label: 'train.csv', icon: 'ui:table', sub: '1,460 sales' },
  core: { label: 'Pipeline', icon: 'scikitlearn' },
  lanes: [
    { label: 'Linear regression', icon: 'ui:trending-up', done: true, sub: 'Baseline' },
    { label: 'Random forest', icon: 'ui:trees', done: true, sub: '100 trees' },
    { label: 'Decision tree', icon: 'ui:git-fork', done: true, sub: 'Depth 10' },
  ],
})
