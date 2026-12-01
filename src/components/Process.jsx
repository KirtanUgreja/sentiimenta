// pinned-chapters (dealt moment): the section holds for one screen of scroll while its three steps open in
// turn and the frame on the right changes to each step's window. Every window shows a real moment from the
// public notebooks: a city filed under two spellings (04_Delivery_Truck), the fold scores of a random
// forest (06_House_Price) and the recommendations of the staff survey report (01_Employee_Satisfaction).

const ORIGINS = [
  ['Bangalore Rural', '568'],
  ['Kanchipuram', '443', 'is-pair'],
  ['Pune', '430'],
  ['Sedarapet', '409'],
  ['Tiruvallur', '368'],
  ['KANCHIPURAM', '365', 'is-pair is-mark'],
]

const FOLDS = ['26,538', '34,064', '33,456', '23,736', '37,066']

const CV_CODE = `<span class="f">cross_val_score</span>(forest_reg, X_train, y_train,
    cv=<span class="n">5</span>, scoring=<span class="n">'neg_mean_squared_error'</span>)`

export default function Process() {
  return (
    <section className="section" id="process" style={{ '--h': 2 }} data-moment="pinned-chapters" aria-labelledby="process-h">
      <div className="wrap mo-pc__grid">
        <div className="mo-pc__text">
          <h2 id="process-h">How a data project runs</h2>
          <ol className="mo-pc__steps">
            <li className="mo-pc__step">
              <h3>Read and clean the data</h3>
              <p>We count gaps, duplicates and spelling slips before any model. In the truck data, one city sat under two spellings.</p>
              <figure className="mo-pc__visual mo-pc__visual--lit">
                <div className="pc-win" role="img" aria-label="Trips per origin city in the delivery truck data: Kanchipuram appears twice, as Kanchipuram with 443 trips and KANCHIPURAM with 365">
                  <div className="pc-win__bar"><span className="pc-win__dots" aria-hidden="true"><i /><i /><i /></span><span>df[&apos;Origin_Location&apos;].value_counts()</span></div>
                  <ul className="pc-win__table">
                    {ORIGINS.map(([city, n, cls]) => (
                      <li key={city} className={cls}><span>{city}</span><b>{n}</b></li>
                    ))}
                  </ul>
                  <div className="pc-win__note">Kanchipuram is listed twice: 808 trips in all</div>
                </div>
              </figure>
            </li>
            <li className="mo-pc__step">
              <h3>Train and compare models</h3>
              <p>Every model is scored on the same folds, so the comparison is fair. The house price notebook ran three side by side.</p>
              <figure className="mo-pc__visual mo-pc__visual--lit">
                <div className="pc-win" role="img" aria-label="Five-fold cross-validation of the random forest on 1,460 house sales, with an error per fold between $23,736 and $37,066">
                  <div className="pc-win__bar"><span className="pc-win__dots" aria-hidden="true"><i /><i /><i /></span><span>06_House_Price / main.ipynb</span></div>
                  <pre className="pc-win__code"><code dangerouslySetInnerHTML={{ __html: CV_CODE }} /></pre>
                  <ul className="pc-win__folds">
                    {FOLDS.map((v, i) => (
                      <li key={v} style={{ '--v': Number(v.replace(',', '')) / 40000 }}>
                        <span>Fold {i + 1}</span><i /><b>${v}</b>
                      </li>
                    ))}
                  </ul>
                </div>
              </figure>
            </li>
            <li className="mo-pc__step">
              <h3>Write the data report</h3>
              <p>You get the scores, the charts and plain advice. The staff survey report, for one, suggested rewarding long service.</p>
              <figure className="mo-pc__visual mo-pc__visual--lit">
                <div className="pc-win pc-win--doc" role="img" aria-label="The recommendations page of the employee satisfaction report">
                  <div className="pc-win__bar"><span className="pc-win__dots" aria-hidden="true"><i /><i /><i /></span><span>Task 5: Recommendations</span></div>
                  <div className="pc-win__doc">
                    <h4>Time on the job</h4>
                    <div className="pc-win__p">Satisfaction rises with time on the job. Support long-term retention, and <span className="pc-win__mark">recognise and reward employees for their tenure</span>.</div>
                    <h4>Tenure</h4>
                    <div className="pc-win__p">As with time on the job, recognise employees for their tenure to keep satisfaction up.</div>
                  </div>
                </div>
              </figure>
            </li>
          </ol>
        </div>
        <div className="mo-pc__visuals frame" />
      </div>
    </section>
  )
}
